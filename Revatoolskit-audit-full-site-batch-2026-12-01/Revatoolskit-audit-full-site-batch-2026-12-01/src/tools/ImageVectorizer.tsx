import React, { useState, useRef, useEffect } from "react";
import { 
  Upload, 
  X, 
  Check, 
  Download, 
  Image as ImageIcon, 
  Sliders, 
  Maximize2, 
  Copy, 
  ChevronDown, 
  ChevronUp, 
  Sparkles, 
  Eye, 
  RefreshCw,
  Layers,
  Settings,
  Flame,
  Palette,
  Binary
} from "lucide-react";
import { useI18n } from "../i18n/context";
import { sanitizeSvgMarkup } from "../lib/sanitize-svg";
import { getExtraToolTranslations } from "../i18n/extra-tool-translations";

interface Point {
  x: number;
  y: number;
}

interface Segment {
  p1: Point;
  p2: Point;
}

interface ImageAsset {
  id: string;
  name: string;
  size: number;
  dataUrl: string;
  originalWidth: number;
  originalHeight: number;
  vectorSvg: string | null;
  status: "idle" | "processing" | "success" | "error";
  error?: string;
}

interface Color {
  r: number;
  g: number;
  b: number;
}

// Fisher-Yates array shuffling
function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export default function ImageVectorizer() {
  const { lang, batch5Image } = useI18n();
  const vecT = getExtraToolTranslations(lang);
  const [image, setImage] = useState<ImageAsset | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Vectorizer settings
  const [traceStyle, setTraceStyle] = useState<"silhouette" | "multicolor" | "sketch">("multicolor");
  const [resolution, setResolution] = useState<number>(300); // 150 (Fast), 300 (Balanced), 450 (Detailed)
  const [colorCount, setColorCount] = useState<number>(5); // 2 to 12 colors
  const [threshold, setThreshold] = useState<number>(128); // 0 to 255 for binary / sketch
  const [simplification, setSimplification] = useState<number>(1.0); // RDP Epsilon: 0.2 to 3.0
  const [speckleFilter, setSpeckleFilter] = useState<number>(4); // Min path area: 0 to 40
  const [smoothEdges, setSmoothEdges] = useState<boolean>(true); // Bezier vs sharp polygon
  const [hasBackground, setHasBackground] = useState<boolean>(false);
  const [backgroundColor, setBackgroundColor] = useState<string>("#ffffff");
  const [customFillColor, setCustomFillColor] = useState<string>("#1e293b"); // Silhouette color

  // View & UI states
  const [previewMode, setPreviewMode] = useState<"after" | "side-by-side" | "split-slider">("split-slider");
  const [copiedSvg, setCopiedSvg] = useState(false);
  const [isSvgSnippetOpen, setIsSvgSnippetOpen] = useState(false);

  // Split-slider control
  const [sliderPosition, setSliderPosition] = useState<number>(50); // 0% to 100%
  const sliderContainerRef = useRef<HTMLDivElement>(null);
  const isDraggingSlider = useRef<boolean>(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const formatSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  const getImageDimensions = (dataUrl: string): Promise<{ width: number; height: number }> => {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        resolve({ width: img.naturalWidth, height: img.naturalHeight });
      };
      img.onerror = () => {
        resolve({ width: 0, height: 0 });
      };
      img.src = dataUrl;
    });
  };

  // Trigger vectorization when parameters change
  useEffect(() => {
    if (!image) return;

    const timer = setTimeout(() => {
      vectorizeImage();
    }, 200); // Debounce slider changes slightly for smooth UX

    return () => clearTimeout(timer);
  }, [
    image?.dataUrl, 
    traceStyle, 
    resolution, 
    colorCount, 
    threshold, 
    simplification, 
    speckleFilter, 
    smoothEdges, 
    hasBackground, 
    backgroundColor, 
    customFillColor
  ]);

  // K-means color clustering algorithm
  const kmeans = (pixels: Color[], k: number, iterations = 6): Color[] => {
    if (pixels.length === 0) return [];
    
    // Choose k centroids by sampling randomly
    let centroids: Color[] = [];
    const shuffledPixels = shuffleArray(pixels);
    const sampleSize = Math.min(k, shuffledPixels.length);
    for (let i = 0; i < sampleSize; i++) {
      centroids.push({ ...shuffledPixels[i] });
    }
    
    // Fallback if we don't have enough colors
    while (centroids.length < k) {
      centroids.push({ r: Math.random() * 255, g: Math.random() * 255, b: Math.random() * 255 });
    }

    for (let iter = 0; iter < iterations; iter++) {
      const clusters: Color[][] = Array.from({ length: k }, () => []);
      
      for (const p of pixels) {
        let minDist = Infinity;
        let bestCentroid = 0;
        for (let c = 0; c < k; c++) {
          const dist = Math.pow(p.r - centroids[c].r, 2) + 
                       Math.pow(p.g - centroids[c].g, 2) + 
                       Math.pow(p.b - centroids[c].b, 2);
          if (dist < minDist) {
            minDist = dist;
            bestCentroid = c;
          }
        }
        clusters[bestCentroid].push(p);
      }

      for (let c = 0; c < k; c++) {
        if (clusters[c].length === 0) continue;
        let sumR = 0, sumG = 0, sumB = 0;
        for (const p of clusters[c]) {
          sumR += p.r;
          sumG += p.g;
          sumB += p.b;
        }
        centroids[c] = {
          r: Math.round(sumR / clusters[c].length),
          g: Math.round(sumG / clusters[c].length),
          b: Math.round(sumB / clusters[c].length)
        };
      }
    }

    return centroids;
  };

  // Ramer-Douglas-Peucker line simplification
  const getSqSegDist = (p: Point, p1: Point, p2: Point): number => {
    let x = p1.x;
    let y = p1.y;
    let dx = p2.x - x;
    let dy = p2.y - y;

    if (dx !== 0 || dy !== 0) {
      const t = ((p.x - x) * dx + (p.y - y) * dy) / (dx * dx + dy * dy);
      if (t > 1) {
        x = p2.x;
        y = p2.y;
      } else if (t > 0) {
        x += dx * t;
        y += dy * t;
      }
    }

    dx = p.x - x;
    dy = p.y - y;
    return dx * dx + dy * dy;
  };

  const rdpSimplify = (points: Point[], epsilon: number): Point[] => {
    if (points.length <= 2) return points;

    let maxSqDist = 0;
    let index = 0;
    const end = points.length - 1;

    for (let i = 1; i < end; i++) {
      const sqDist = getSqSegDist(points[i], points[0], points[end]);
      if (sqDist > maxSqDist) {
        index = i;
        maxSqDist = sqDist;
      }
    }

    if (maxSqDist > epsilon * epsilon) {
      const results1 = rdpSimplify(points.slice(0, index + 1), epsilon);
      const results2 = rdpSimplify(points.slice(index), epsilon);
      return results1.slice(0, results1.length - 1).concat(results2);
    } else {
      return [points[0], points[end]];
    }
  };

  // Shoelace formula for polygon area
  const getPolygonArea = (points: Point[]): number => {
    let area = 0;
    const n = points.length;
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n;
      area += points[i].x * points[j].y;
      area -= points[j].x * points[i].y;
    }
    return Math.abs(area) / 2;
  };

  // Stitch individual line segments from Marching Squares into closed contours
  const stitchSegments = (segments: Segment[]): Point[][] => {
    const getKey = (p: Point) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
    const adj = new Map<string, { pt: Point; neighbors: string[] }>();
    
    const addNode = (p: Point) => {
      const k = getKey(p);
      if (!adj.has(k)) {
        adj.set(k, { pt: p, neighbors: [] });
      }
    };

    for (const s of segments) {
      addNode(s.p1);
      addNode(s.p2);
      const k1 = getKey(s.p1);
      const k2 = getKey(s.p2);
      if (k1 !== k2) {
        adj.get(k1)!.neighbors.push(k2);
        adj.get(k2)!.neighbors.push(k1);
      }
    }

    const visited = new Set<string>();
    const paths: Point[][] = [];

    for (const [startKey, node] of adj.entries()) {
      if (visited.has(startKey)) continue;

      const path: Point[] = [node.pt];
      visited.add(startKey);

      let currKey = startKey;
      let nextKey: string | null = null;

      // Find an initial unvisited neighbor
      const neighbors = node.neighbors;
      for (const n of neighbors) {
        if (!visited.has(n)) {
          nextKey = n;
          break;
        }
      }

      if (!nextKey && neighbors.length > 0) {
        const firstNeighbor = adj.get(neighbors[0])!;
        path.push(firstNeighbor.pt);
        paths.push(path);
        continue;
      }

      while (nextKey) {
        visited.add(nextKey);
        const nextNode = adj.get(nextKey)!;
        path.push(nextNode.pt);

        let foundNext = false;
        for (const n of nextNode.neighbors) {
          if (!visited.has(n)) {
            currKey = nextKey;
            nextKey = n;
            foundNext = true;
            break;
          }
        }

        if (!foundNext) {
          // Check if we can close the loop with startKey
          let canClose = false;
          for (const n of nextNode.neighbors) {
            if (n === startKey && path.length > 2) {
              canClose = true;
              break;
            }
          }
          if (canClose) {
            path.push(node.pt);
          }
          nextKey = null;
        }
      }

      if (path.length >= 3) {
        paths.push(path);
      }
    }

    return paths;
  };

  // Convert points to SVG smooth cubic/quadratic curves or flat lines
  const generatePathData = (points: Point[], smooth: boolean): string => {
    if (points.length < 3) return "";
    
    if (!smooth) {
      return points.map((p, idx) => `${idx === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ") + " Z";
    }

    // Midpoint Bezier Smoothing (Chaikin / Quadratic curves)
    let d = `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;
    for (let i = 1; i < points.length - 1; i++) {
      const xc = (points[i].x + points[i + 1].x) / 2;
      const yc = (points[i].y + points[i + 1].y) / 2;
      d += ` Q ${points[i].x.toFixed(1)} ${points[i].y.toFixed(1)}, ${xc.toFixed(1)} ${yc.toFixed(1)}`;
    }
    const last = points[points.length - 1];
    d += ` L ${last.x.toFixed(1)} ${last.y.toFixed(1)} Z`;
    return d;
  };

  // Main Vectorizer Engine
  const vectorizeImage = () => {
    if (!image) return;
    setIsProcessing(true);

    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      if (img.naturalWidth * img.naturalHeight > 20000000) {
        setErrorMessage("Image dimensions exceed the 20-megapixel processing limit.");
        setIsProcessing(false);
        return;
      }
      const canvas = canvasRef.current;
      if (!canvas) {
        setIsProcessing(false);
        return;
      }

      const ctx = canvas.getContext("2d");
      if (!ctx) {
        setIsProcessing(false);
        return;
      }

      // 1. Resize image proportionally to fit target resolution width/height for fast client tracing
      let width = img.naturalWidth;
      let height = img.naturalHeight;
      const maxDim = resolution;

      if (width > maxDim || height > maxDim) {
        if (width > height) {
          height = Math.round((height * maxDim) / width);
          width = maxDim;
        } else {
          width = Math.round((width * maxDim) / height);
          height = maxDim;
        }
      }

      canvas.width = width;
      canvas.height = height;
      ctx.clearRect(0, 0, width, height);
      ctx.drawImage(img, 0, 0, width, height);

      // Extract pixel info
      const imgData = ctx.getImageData(0, 0, width, height);
      const data = imgData.data;

      // Initialize structures for different styles
      let svgLayers: { colorHex: string; pathStr: string }[] = [];

      if (traceStyle === "silhouette") {
        // STYLE 1: Monochrome Silhouette
        const binaryGrid: boolean[][] = Array.from({ length: width }, () => new Array(height).fill(false));
        for (let y = 0; y < height; y++) {
          for (let x = 0; x < width; x++) {
            const idx = (y * width + x) * 4;
            const r = data[idx];
            const g = data[idx + 1];
            const b = data[idx + 2];
            const gray = 0.299 * r + 0.587 * g + 0.114 * b;
            binaryGrid[x][y] = gray < threshold; // Darker than threshold becomes solid silhouette
          }
        }

        const segments = runMarchingSquares(binaryGrid, width, height);
        const contours = stitchSegments(segments);
        const filteredContours = contours.filter(path => getPolygonArea(path) >= speckleFilter);
        const simplified = filteredContours.map(path => rdpSimplify(path, simplification));
        const pathStrings = simplified.map(path => generatePathData(path, smoothEdges)).filter(Boolean);

        if (pathStrings.length > 0) {
          svgLayers.push({
            colorHex: customFillColor,
            pathStr: pathStrings.join(" ")
          });
        }
      } 
      else if (traceStyle === "sketch") {
        // STYLE 2: Line Art Sketch (Sobel Edge Trace)
        const grayGrid: number[][] = Array.from({ length: width }, () => new Array(height).fill(0));
        for (let y = 0; y < height; y++) {
          for (let x = 0; x < width; x++) {
            const idx = (y * width + x) * 4;
            grayGrid[x][y] = 0.299 * data[idx] + 0.587 * data[idx + 1] + 0.114 * data[idx + 2];
          }
        }

        // Apply Sobel edge magnitude operators
        const edgeGrid: boolean[][] = Array.from({ length: width }, () => new Array(height).fill(false));
        for (let y = 1; y < height - 1; y++) {
          for (let x = 1; x < width - 1; x++) {
            const gx = 
              -1 * grayGrid[x - 1][y - 1] + 1 * grayGrid[x + 1][y - 1] +
              -2 * grayGrid[x - 1][y]     + 2 * grayGrid[x + 1][y] +
              -1 * grayGrid[x - 1][y + 1] + 1 * grayGrid[x + 1][y + 1];

            const gy = 
              -1 * grayGrid[x - 1][y - 1] - 2 * grayGrid[x][y - 1] - 1 * grayGrid[x + 1][y - 1] +
              1 * grayGrid[x - 1][y + 1] + 2 * grayGrid[x][y + 1] + 1 * grayGrid[x + 1][y + 1];

            const magnitude = Math.sqrt(gx * gx + gy * gy);
            // If edge strength exceeds normalized gradient threshold
            edgeGrid[x][y] = magnitude > (threshold * 0.7);
          }
        }

        const segments = runMarchingSquares(edgeGrid, width, height);
        const contours = stitchSegments(segments);
        const filteredContours = contours.filter(path => getPolygonArea(path) >= speckleFilter);
        const simplified = filteredContours.map(path => rdpSimplify(path, simplification));
        const pathStrings = simplified.map(path => generatePathData(path, smoothEdges)).filter(Boolean);

        if (pathStrings.length > 0) {
          svgLayers.push({
            colorHex: customFillColor,
            pathStr: pathStrings.join(" ")
          });
        }
      } 
      else {
        // STYLE 3: Multi-Color Adaptive Layers (Posterization)
        // Sample pixels for K-means training (use max 1500 pixels for fast initialization)
        const sampledPixels: Color[] = [];
        const step = Math.max(1, Math.floor(data.length / (4 * 1500)));
        for (let i = 0; i < data.length; i += 4 * step) {
          sampledPixels.push({
            r: data[i],
            g: data[i + 1],
            b: data[i + 2]
          });
        }

        // Generate centroids representing dominant adaptive palette colors
        const centroids = kmeans(sampledPixels, colorCount);

        // Map every pixel in the active image grid to closest centroid index
        const colorGrids: boolean[][][] = Array.from({ length: centroids.length }, () => 
          Array.from({ length: width }, () => new Array(height).fill(false))
        );

        for (let y = 0; y < height; y++) {
          for (let x = 0; x < width; x++) {
            const idx = (y * width + x) * 4;
            const r = data[idx];
            const g = data[idx + 1];
            const b = data[idx + 2];

            let minDist = Infinity;
            let bestIndex = 0;
            for (let c = 0; c < centroids.length; c++) {
              const dist = Math.pow(r - centroids[c].r, 2) + 
                           Math.pow(g - centroids[c].g, 2) + 
                           Math.pow(b - centroids[c].b, 2);
              if (dist < minDist) {
                minDist = dist;
                bestIndex = c;
              }
            }
            colorGrids[bestIndex][x][y] = true;
          }
        }

        // Trace and simplify layers separately for each centroid
        centroids.forEach((centroid, cIndex) => {
          const segments = runMarchingSquares(colorGrids[cIndex], width, height);
          const contours = stitchSegments(segments);
          const filtered = contours.filter(path => getPolygonArea(path) >= speckleFilter);
          const simplified = filtered.map(path => rdpSimplify(path, simplification));
          const pathStrings = simplified.map(path => generatePathData(path, smoothEdges)).filter(Boolean);

          if (pathStrings.length > 0) {
            const colorHex = rgbToHex(centroid.r, centroid.g, centroid.b);
            svgLayers.push({
              colorHex,
              pathStr: pathStrings.join(" ")
            });
          }
        });

        // Sort layers from largest area to smallest area so smaller detail shapes are rendered on top
        svgLayers.sort((a, b) => b.pathStr.length - a.pathStr.length);
      }

      // 4. Assemble Final SVG String
      const bgRect = hasBackground ? `<rect width="100%" height="100%" fill="${backgroundColor}" />` : "";
      
      let vectorSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="100%" height="100%">
  ${bgRect}
  ${svgLayers.map(layer => `<path d="${layer.pathStr}" fill="${layer.colorHex}" stroke="${traceStyle === "sketch" ? layer.colorHex : "none"}" stroke-width="${traceStyle === "sketch" ? "1.5" : "0"}" stroke-linecap="round" stroke-linejoin="round" />`).join("\n  ")}
</svg>`;

      setImage(prev => {
        if (!prev) return null;
        return {
          ...prev,
          vectorSvg,
          status: "success"
        };
      });
      setIsProcessing(false);
    };

    img.onerror = () => {
      setIsProcessing(false);
      setImage(prev => {
        if (!prev) return null;
        return {
          ...prev,
          status: "error",
          error: "Failed to load uploaded graphic."
        };
      });
    };

    img.src = image.dataUrl;
  };

  // Marching Squares implementation
  const runMarchingSquares = (grid: boolean[][], W: number, H: number): Segment[] => {
    const segments: Segment[] = [];

    for (let y = 0; y < H - 1; y++) {
      for (let x = 0; x < W - 1; x++) {
        // Check 4 corner pixels of cell (x, y)
        const tl = grid[x][y];
        const tr = grid[x + 1][y];
        const br = grid[x + 1][y + 1];
        const bl = grid[x][y + 1];

        // 4-bit case index
        const cellValue = (tl ? 8 : 0) | (tr ? 4 : 0) | (br ? 2 : 0) | (bl ? 1 : 0);

        const pT = { x: x + 0.5, y: y };
        const pR = { x: x + 1, y: y + 0.5 };
        const pB = { x: x + 0.5, y: y + 1 };
        const pL = { x: x, y: y + 0.5 };

        switch (cellValue) {
          case 1:  segments.push({ p1: pL, p2: pB }); break;
          case 2:  segments.push({ p1: pB, p2: pR }); break;
          case 3:  segments.push({ p1: pL, p2: pR }); break;
          case 4:  segments.push({ p1: pT, p2: pR }); break;
          case 5:
            segments.push({ p1: pL, p2: pT });
            segments.push({ p1: pB, p2: pR });
            break;
          case 6:  segments.push({ p1: pT, p2: pB }); break;
          case 7:  segments.push({ p1: pL, p2: pT }); break;
          case 8:  segments.push({ p1: pL, p2: pT }); break;
          case 9:  segments.push({ p1: pT, p2: pB }); break;
          case 10:
            segments.push({ p1: pL, p2: pB });
            segments.push({ p1: pT, p2: pR });
            break;
          case 11: segments.push({ p1: pT, p2: pR }); break;
          case 12: segments.push({ p1: pL, p2: pR }); break;
          case 13: segments.push({ p1: pB, p2: pR }); break;
          case 14: segments.push({ p1: pL, p2: pB }); break;
          default: break; // Cases 0 and 15 have no boundary segments crossing
        }
      }
    }

    return segments;
  };

  const rgbToHex = (r: number, g: number, b: number): string => {
    return "#" + [r, g, b].map(x => {
      const hex = x.toString(16);
      return hex.length === 1 ? "0" + hex : hex;
    }).join("");
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    setErrorMessage(null);
    const selectedFiles = e.target.files;
    if (!selectedFiles || selectedFiles.length === 0) return;

    const file = selectedFiles[0];
    if (!file.type.startsWith("image/") || file.type === "image/svg+xml") {
      setErrorMessage(vecT.validImageRequired || "Please select a raster image file.");
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setErrorMessage("Images must be 10 MB or smaller.");
      return;
    }

    try {
      const dataUrl = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => {
          if (typeof reader.result === "string") resolve(reader.result);
          else reject(new Error("The image file returned no readable data."));
        };
        reader.onerror = () => reject(new Error("The image file could not be read."));
        reader.onabort = () => reject(new Error("Image file reading was cancelled."));
        reader.readAsDataURL(file);
      });

      const { width, height } = await getImageDimensions(dataUrl);
      if (!width || !height || width * height > 20000000) {
        throw new Error("Image dimensions are invalid or exceed the 20-megapixel limit.");
      }
      const baseName = file.name.substring(0, file.name.lastIndexOf('.')) || file.name;

      setImage({
        id: crypto.randomUUID(),
        name: baseName,
        size: file.size,
        dataUrl,
        originalWidth: width,
        originalHeight: height,
        vectorSvg: null,
        status: "idle"
      });
    } catch (err) {
      console.error(err);
      setErrorMessage(vecT.failedToRead || "Failed to read image file.");
    }

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleDownload = () => {
    if (!image || !image.vectorSvg) return;
    const blob = new Blob([image.vectorSvg], { type: "image/svg+xml" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${image.name}_vectorized.svg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const copySvgToClipboard = () => {
    if (!image || !image.vectorSvg) return;
    navigator.clipboard.writeText(image.vectorSvg);
    setCopiedSvg(true);
    setTimeout(() => setCopiedSvg(false), 2000);
  };

  const clearImage = () => {
    setImage(null);
    setErrorMessage(null);
  };

  // Slider controls logic
  const handleSliderMove = (clientX: number) => {
    if (!sliderContainerRef.current) return;
    const rect = sliderContainerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleStartDrag = (clientX: number) => {
    isDraggingSlider.current = true;
    handleSliderMove(clientX);
  };

  useEffect(() => {
    const handleMouseUpGlobal = () => {
      isDraggingSlider.current = false;
    };

    const handleMouseMoveGlobal = (e: MouseEvent) => {
      if (isDraggingSlider.current) {
        handleSliderMove(e.clientX);
      }
    };

    const handleTouchMoveGlobal = (e: TouchEvent) => {
      if (isDraggingSlider.current && e.touches.length > 0) {
        handleSliderMove(e.touches[0].clientX);
      }
    };

    window.addEventListener("mouseup", handleMouseUpGlobal);
    window.addEventListener("mousemove", handleMouseMoveGlobal);
    window.addEventListener("touchend", handleMouseUpGlobal);
    window.addEventListener("touchmove", handleTouchMoveGlobal, { passive: true });
    
    return () => {
      window.removeEventListener("mouseup", handleMouseUpGlobal);
      window.removeEventListener("mousemove", handleMouseMoveGlobal);
      window.removeEventListener("touchend", handleMouseUpGlobal);
      window.removeEventListener("touchmove", handleTouchMoveGlobal);
    };
  }, []);

  return (
    <div className="space-y-8" id="image-vectorization-root">
      
      {/* Hidden processing helper canvas */}
      <canvas ref={canvasRef} className="hidden" />

      {/* Editor Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Settings and parameters (span 5) */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Source Image Panel */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-md p-6">
            <h3 className="text-sm font-bold text-slate-700 dark:text-slate-200 flex items-center gap-1.5 mb-4">
              <ImageIcon className="w-4 h-4 text-emerald-500" />
              {vecT.sourceImage || "Source Image Asset"}
            </h3>

            {errorMessage && (
              <div className="p-3 bg-rose-50 border border-rose-100 dark:bg-rose-950/20 dark:border-rose-900/30 rounded-xl text-xs text-rose-600 dark:text-rose-400 font-semibold mb-4">
                {errorMessage}
              </div>
            )}

            {!image ? (
              <div 
                onClick={() => fileInputRef.current?.click()}
                className="border-2 border-dashed border-slate-200 dark:border-slate-800 hover:border-indigo-400 dark:hover:border-indigo-500/80 rounded-2xl p-8 text-center cursor-pointer transition bg-slate-50/50 dark:bg-slate-950/20 flex flex-col items-center justify-center space-y-3"
              >
                <div className="p-3 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 rounded-2xl">
                  <Upload className="w-6 h-6 animate-bounce" />
                </div>
                <div>
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-300 block">{batch5Image.uploadImage}</span>
                  <span className="text-[10px] text-slate-400 block mt-1">{batch5Image.supportsFormats}</span>
                </div>
                <button
                  type="button"
                  className="px-3 py-1.5 bg-indigo-600 text-white font-bold text-[10px] rounded-lg shadow-sm hover:bg-indigo-500 transition cursor-pointer"
                >
                  {batch5Image.selectFile}
                </button>
                <input 
                  ref={fileInputRef}
                  type="file" 
                  accept="image/*" 
                  onChange={handleFileChange}
                  className="hidden" 
                />
              </div>
            ) : (
              <div className="p-4 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-100 dark:border-slate-850 flex items-center justify-between">
                <div className="flex items-center space-x-3 overflow-hidden">
                  <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-slate-200 dark:bg-slate-800 shrink-0 border border-slate-200 dark:border-slate-800">
                    <img 
                      src={image.dataUrl} 
                      alt="Thumbnail source" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="overflow-hidden">
                    <span className="text-xs font-bold text-slate-700 dark:text-slate-200 block truncate" title={image.name}>
                      {image.name}
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono block mt-0.5">
                      {image.originalWidth}×{image.originalHeight} px • {formatSize(image.size)}
                    </span>
                  </div>
                </div>
                <button
                  onClick={clearImage}
                  className="p-1.5 text-slate-400 hover:text-rose-500 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-900 transition cursor-pointer"
                  title="Remove graphic"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          {/* Configuration Parameters Panel */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-md p-6 space-y-5">
            <h3 className="text-sm font-bold text-slate-700 dark:text-slate-200 flex items-center gap-1.5">
              <Sliders className="w-4 h-4 text-indigo-500" />
              {batch5Image.vectorizerTitle}
            </h3>

            {/* Trace Style Selector */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-500 uppercase block">{batch5Image.traceFilter}</label>
              <div className="grid grid-cols-3 gap-2">
                <button
                  onClick={() => setTraceStyle("multicolor")}
                  className={`px-2 py-2 rounded-lg border text-xs font-bold transition flex flex-col items-center gap-1 cursor-pointer ${traceStyle === "multicolor" ? "bg-indigo-50 border-indigo-200 text-indigo-600 dark:bg-indigo-950/40 dark:border-indigo-900" : "bg-slate-50/50 border-slate-150 text-slate-600 dark:bg-slate-950/20 dark:border-slate-850 dark:text-slate-400"}`}
                >
                  <Palette className="w-4 h-4" />
                  <span>{vecT.multicolor || "Multicolor"}</span>
                </button>
                <button
                  onClick={() => setTraceStyle("silhouette")}
                  className={`px-2 py-2 rounded-lg border text-xs font-bold transition flex flex-col items-center gap-1 cursor-pointer ${traceStyle === "silhouette" ? "bg-indigo-50 border-indigo-200 text-indigo-600 dark:bg-indigo-950/40 dark:border-indigo-900" : "bg-slate-50/50 border-slate-150 text-slate-600 dark:bg-slate-950/20 dark:border-slate-850 dark:text-slate-400"}`}
                >
                  <Binary className="w-4 h-4" />
                  <span>{vecT.silhouette || "Silhouette"}</span>
                </button>
                <button
                  onClick={() => setTraceStyle("sketch")}
                  className={`px-2 py-2 rounded-lg border text-xs font-bold transition flex flex-col items-center gap-1 cursor-pointer ${traceStyle === "sketch" ? "bg-indigo-50 border-indigo-200 text-indigo-600 dark:bg-indigo-950/40 dark:border-indigo-900" : "bg-slate-50/50 border-slate-150 text-slate-600 dark:bg-slate-950/20 dark:border-slate-850 dark:text-slate-400"}`}
                >
                  <Flame className="w-4 h-4" />
                  <span>{vecT.sketch || "Sketch"}</span>
                </button>
              </div>
            </div>

            {/* Resolution/Fidelity Level Selector */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-500 uppercase block">{batch5Image.quality}</label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { label: vecT.low || "Low", value: 150 },
                  { label: vecT.medium || "Medium", value: 300 },
                  { label: vecT.high || "High", value: 450 }
                ].map((item) => (
                  <button
                    key={item.value}
                    onClick={() => setResolution(item.value)}
                    className={`px-2 py-1.5 rounded-lg border text-xs font-bold transition cursor-pointer ${resolution === item.value ? "bg-indigo-600 border-indigo-600 text-white shadow-sm" : "bg-slate-50/50 border-slate-150 text-slate-600 dark:bg-slate-950/20 dark:border-slate-850 dark:text-slate-400"}`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Dynamic settings based on selected style */}
            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-4">
              
              {/* Dynamic Option 1: Posterization Color count (multicolor only) */}
              {traceStyle === "multicolor" && (
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-slate-500 dark:text-slate-400">{batch5Image.colorCount}</span>
                    <span className="text-indigo-600 dark:text-indigo-400 font-mono font-bold">{colorCount}</span>
                  </div>
                  <input 
                    type="range"
                    min="2"
                    max="12"
                    value={colorCount}
                    onChange={(e) => setColorCount(parseInt(e.target.value) || 5)}
                    className="w-full accent-indigo-600 dark:accent-indigo-500 cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                    <span>2</span>
                    <span>7</span>
                    <span>12</span>
                  </div>
                </div>
              )}

              {/* Dynamic Option 2: Binary Threshold Level (silhouette and sketch) */}
              {traceStyle !== "multicolor" && (
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-slate-500 dark:text-slate-400">{batch5Image.contrast}</span>
                    <span className="text-indigo-600 dark:text-indigo-400 font-mono font-bold">{threshold}</span>
                  </div>
                  <input 
                    type="range"
                    min="10"
                    max="240"
                    value={threshold}
                    onChange={(e) => setThreshold(parseInt(e.target.value) || 128)}
                    className="w-full accent-indigo-600 dark:accent-indigo-500 cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                    <span>10</span>
                    <span>128</span>
                    <span>240</span>
                  </div>
                </div>
              )}

              {/* Dynamic Option 3: Silhouette Fill Color Picker (silhouette and sketch) */}
              {traceStyle !== "multicolor" && (
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-500 uppercase block">{batch5Image.backgroundColor}</label>
                  <div className="flex items-center space-x-3">
                    <input 
                      type="color"
                      value={customFillColor}
                      onChange={(e) => setCustomFillColor(e.target.value)}
                      className="w-10 h-10 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent cursor-pointer shrink-0"
                    />
                    <input 
                      type="text"
                      value={customFillColor}
                      onChange={(e) => setCustomFillColor(e.target.value)}
                      className="w-full p-2.5 text-xs font-mono bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-700 dark:text-slate-300"
                    />
                  </div>
                </div>
              )}

              {/* Douglas-Peucker Simplification (Epsilon) Slider */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-slate-500 dark:text-slate-400">{batch5Image.traceFilter}</span>
                  <span className="text-indigo-600 dark:text-indigo-400 font-mono font-bold">{simplification.toFixed(1)} px</span>
                </div>
                <input 
                  type="range"
                  min="0.2"
                  max="3.0"
                  step="0.1"
                  value={simplification}
                  onChange={(e) => setSimplification(parseFloat(e.target.value) || 1.0)}
                  className="w-full accent-indigo-600 dark:accent-indigo-500 cursor-pointer"
                />
              </div>

              {/* Speckle Area Denoise Slider */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-slate-500 dark:text-slate-400">{batch5Image.traceFilter}</span>
                  <span className="text-indigo-600 dark:text-indigo-400 font-mono font-bold">{speckleFilter} px²</span>
                </div>
                <input 
                  type="range"
                  min="0"
                  max="40"
                  value={speckleFilter}
                  onChange={(e) => setSpeckleFilter(parseInt(e.target.value) || 0)}
                  className="w-full accent-indigo-600 dark:accent-indigo-500 cursor-pointer"
                />
              </div>

              {/* Smooth Corners Toggle */}
              <div className="flex items-center justify-between pt-1">
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">{vecT.smoothCorners || "Smooth Corners"}</span>
                <button
                  onClick={() => setSmoothEdges(!smoothEdges)}
                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out outline-none ${smoothEdges ? "bg-indigo-600" : "bg-slate-200 dark:bg-slate-800"}`}
                >
                  <span className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-sm ring-0 transition duration-200 ease-in-out ${smoothEdges ? "translate-x-5" : "translate-x-0"}`} />
                </button>
              </div>

              {/* Background Color Config */}
              <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">{batch5Image.backgroundColor}</span>
                  <button
                    onClick={() => setHasBackground(!hasBackground)}
                    className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out outline-none ${hasBackground ? "bg-indigo-600" : "bg-slate-200 dark:bg-slate-800"}`}
                  >
                    <span className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-sm ring-0 transition duration-200 ease-in-out ${hasBackground ? "translate-x-5" : "translate-x-0"}`} />
                  </button>
                </div>

                {hasBackground && (
                  <div className="flex items-center space-x-3">
                    <input 
                      type="color"
                      value={backgroundColor}
                      onChange={(e) => setBackgroundColor(e.target.value)}
                      className="w-10 h-10 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent cursor-pointer shrink-0"
                    />
                    <input 
                      type="text"
                      value={backgroundColor}
                      onChange={(e) => setBackgroundColor(e.target.value)}
                      className="w-full p-2.5 text-xs font-mono bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-700 dark:text-slate-300"
                    />
                  </div>
                )}
              </div>

            </div>

            {/* Action buttons */}
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={handleDownload}
                disabled={!image || !image.vectorSvg || isProcessing}
                className="py-2.5 bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-100 dark:disabled:bg-slate-850 disabled:text-slate-400 dark:disabled:text-slate-600 text-white font-bold text-xs rounded-xl shadow-sm transition flex items-center justify-center space-x-2 cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>{batch5Image.downloadSvg}</span>
              </button>
              <button
                onClick={copySvgToClipboard}
                disabled={!image || !image.vectorSvg || isProcessing}
                className="py-2.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-750 disabled:bg-slate-50 dark:disabled:bg-slate-900 disabled:text-slate-300 dark:disabled:text-slate-700 text-slate-700 dark:text-slate-200 font-bold text-xs rounded-xl border border-slate-200 dark:border-slate-700 shadow-xs transition flex items-center justify-center space-x-2 cursor-pointer"
              >
                {copiedSvg ? <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" /> : <Copy className="w-4 h-4" />}
                <span>{copiedSvg ? batch5Image.copied : batch5Image.copyCode}</span>
              </button>
            </div>
          </div>

        </div>

        {/* Right Column: Preview Stage Viewport (span 7) */}
        <div className="lg:col-span-7 space-y-6 flex flex-col justify-between h-full">
          
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-md p-6 flex flex-col flex-1">
            
            {/* Viewport Header */}
            <div className="flex flex-wrap justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-4 mb-4 gap-2">
              <h3 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                <Eye className="w-4 h-4 text-indigo-500" />
                {vecT.livePreview || "Live Vector Preview"}
              </h3>
              
              {/* Preview Modes */}
              <div className="flex items-center space-x-1.5 bg-slate-50 dark:bg-slate-950 p-1 rounded-xl border border-slate-150 dark:border-slate-850">
                <button
                  onClick={() => setPreviewMode("split-slider")}
                  disabled={!image}
                  className={`px-2.5 py-1 text-[11px] font-bold rounded-lg cursor-pointer transition ${previewMode === "split-slider" ? "bg-indigo-600 text-white shadow-sm" : "text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"}`}
                >
                  {vecT.splitSlider || "Split Slider"}
                </button>
                <button
                  onClick={() => setPreviewMode("after")}
                  disabled={!image}
                  className={`px-2.5 py-1 text-[11px] font-bold rounded-lg cursor-pointer transition ${previewMode === "after" ? "bg-indigo-600 text-white shadow-sm" : "text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"}`}
                >
                  {vecT.vectorSvgOnly || "Vector SVG Only"}
                </button>
                <button
                  onClick={() => setPreviewMode("side-by-side")}
                  disabled={!image}
                  className={`px-2.5 py-1 text-[11px] font-bold rounded-lg cursor-pointer transition ${previewMode === "side-by-side" ? "bg-indigo-600 text-white shadow-sm" : "text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"}`}
                >
                  {vecT.sideBySide || "Side-By-Side"}
                </button>
              </div>
            </div>

            {/* Stage viewport canvas container */}
            <div className="flex-1 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-150 dark:border-slate-850 min-h-[380px] flex items-center justify-center p-4 relative overflow-hidden">
              
              {!image ? (
                <div className="text-center p-6 space-y-2">
                  <div className="w-12 h-12 rounded-full bg-slate-100 dark:bg-slate-900 flex items-center justify-center mx-auto text-slate-400">
                    <Eye className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-300 block">{vecT.noPreviewAvailable || "No preview available"}</span>
                  <span className="text-[10px] text-slate-400 block max-w-xs mx-auto">
                    {vecT.uploadToConfigure || "Upload an image in the left panel to configure the local multi-layered contour vectorizer engine."}
                  </span>
                </div>
              ) : (
                <div className="w-full h-full flex items-center justify-center max-h-[480px]">
                  
                  {isProcessing && (
                    <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center z-30 rounded-2xl">
                      <div className="flex items-center space-x-2 bg-white dark:bg-slate-900 px-4 py-2.5 rounded-xl border border-slate-150 dark:border-slate-850 shadow-md">
                        <div className="w-4 h-4 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
                        <span className="text-xs font-bold text-slate-600 dark:text-slate-300">{vecT.vectorizingPixels || "Vectorizing Pixels..."}</span>
                      </div>
                    </div>
                  )}

                  {/* Mode 1: Split vertical slider */}
                  {previewMode === "split-slider" && (
                    <div 
                      ref={sliderContainerRef}
                      className="relative max-w-full max-h-[450px] select-none cursor-ew-resize overflow-hidden rounded-lg border border-slate-200 dark:border-slate-800 flex items-center justify-center"
                      onMouseDown={(e) => handleStartDrag(e.clientX)}
                      onTouchStart={(e) => {
                        if (e.touches.length > 0) {
                          handleStartDrag(e.touches[0].clientX);
                        }
                      }}
                    >
                      {/* After (Vectorized SVG) Render base layer */}
                      {image.vectorSvg ? (
                        <div 
                          className="max-w-full max-h-[450px] w-full h-full flex items-center justify-center object-contain select-none pointer-events-none"
                          dangerouslySetInnerHTML={{ __html: sanitizeSvgMarkup(image.vectorSvg || "") }}
                          style={{
                            minWidth: "250px",
                            minHeight: "250px"
                          }}
                        />
                      ) : (
                        <img 
                          src={image.dataUrl} 
                          alt="Fallback state"
                          className="max-w-full max-h-[450px] block select-none pointer-events-none object-contain"
                        />
                      )}

                      {/* Before (Original Photo) Clipped layer */}
                      <img 
                        src={image.dataUrl} 
                        alt="Original State"
                        className="absolute inset-0 w-full h-full object-contain select-none pointer-events-none"
                        style={{ 
                          clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)`,
                          WebkitClipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)`
                        }}
                      />

                      {/* Split Divider */}
                      <div 
                        className="absolute top-0 bottom-0 w-0.5 bg-white shadow-lg flex items-center justify-center z-25 pointer-events-none"
                        style={{ left: `${sliderPosition}%` }}
                      >
                        <div className="w-8 h-8 bg-indigo-600 text-white rounded-full flex items-center justify-center border-2 border-white shadow-md text-xs">
                          <Maximize2 className="w-3.5 h-3.5 rotate-45" />
                        </div>
                      </div>

                    </div>
                  )}

                  {/* Mode 2: Vector SVG Only */}
                  {previewMode === "after" && (
                    <div className="relative w-full h-full flex items-center justify-center">
                      {image.vectorSvg ? (
                        <div 
                          className="max-w-full max-h-[450px] w-full h-full flex items-center justify-center object-contain border border-slate-200 dark:border-slate-800 rounded-lg overflow-hidden bg-white dark:bg-slate-900"
                          dangerouslySetInnerHTML={{ __html: sanitizeSvgMarkup(image.vectorSvg || "") }}
                          style={{
                            minWidth: "250px",
                            minHeight: "250px"
                          }}
                        />
                      ) : (
                        <span className="text-xs text-slate-400">{vecT.processingCoords || "Processing vector coordinates..."}</span>
                      )}
                    </div>
                  )}

                  {/* Mode 3: Side by Side comparison */}
                  {previewMode === "side-by-side" && (
                    <div className="grid grid-cols-2 gap-3 w-full h-full items-center">
                      <div className="space-y-1.5">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block text-center">{vecT.originalPhoto || "Original Photo"}</span>
                        <div className="border border-slate-200 dark:border-slate-800 rounded-lg p-1 bg-white dark:bg-slate-900/50 flex items-center justify-center overflow-hidden">
                          <img src={image.dataUrl} alt="Original thumbnail" className="max-h-[220px] object-contain" />
                        </div>
                      </div>
                      <div className="space-y-1.5">
                        <span className="text-[10px] font-bold text-indigo-500 uppercase tracking-wider block text-center">{vecT.vectorSvg || "Vector SVG"}</span>
                        <div className="border border-slate-200 dark:border-slate-800 rounded-lg p-1 bg-white dark:bg-slate-900/50 flex items-center justify-center overflow-hidden max-h-[228px]">
                          {image.vectorSvg ? (
                            <div 
                              className="w-full h-full max-h-[220px] flex items-center justify-center object-contain overflow-hidden"
                              dangerouslySetInnerHTML={{ __html: sanitizeSvgMarkup(image.vectorSvg || "") }}
                            />
                          ) : (
                            <span className="text-[10px] text-slate-400">{vecT.rendering || "Rendering..."}</span>
                          )}
                        </div>
                      </div>
                    </div>
                  )}

                </div>
              )}

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}
