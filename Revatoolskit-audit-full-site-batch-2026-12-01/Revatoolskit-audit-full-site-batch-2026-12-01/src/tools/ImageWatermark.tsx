import React, { useState, useRef, useEffect } from "react";
import { Upload, X, Check, CheckCircle, AlertCircle, Download, RefreshCw, FileImage, Sliders, Type, Image as ImageIcon, Grid, Settings, Move, RotateCw, Eye } from "lucide-react";
import { useI18n } from "../i18n/context";

interface TargetImage {
  id: string;
  name: string;
  size: number;
  dataUrl: string;
  width: number;
  height: number;
  watermarkedDataUrl: string | null;
  status: "idle" | "rendering" | "success" | "error";
  error?: string;
}

export default function ImageWatermark() {
  const { batch5Image, batch10 } = useI18n();
  const [files, setFiles] = useState<TargetImage[]>([]);
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // Watermark mode: "text" or "image"
  const [watermarkType, setWatermarkType] = useState<"text" | "image">("text");

  // Text Watermark Settings
  const [watermarkText, setWatermarkText] = useState("© RevaTools Kit");
  const [textColor, setTextColor] = useState("#ffffff");
  const [fontFamily, setFontFamily] = useState("sans-serif");
  const [fontSizeRatio, setFontSizeRatio] = useState(6); // % of image width
  const [textOpacity, setTextOpacity] = useState(45); // 0-100
  const [textRotation, setTextRotation] = useState(-15); // degrees

  // Image Watermark Settings
  const [logoDataUrl, setLogoDataUrl] = useState<string | null>(null);
  const [logoName, setLogoName] = useState<string>("");
  const [logoScaleRatio, setLogoScaleRatio] = useState(15); // % of image width
  const [logoOpacity, setLogoOpacity] = useState(55); // 0-100
  const [logoRotation, setLogoRotation] = useState(0); // degrees

  // Positioning
  const [placement, setPlacement] = useState<"top-left" | "top-right" | "center" | "bottom-left" | "bottom-right" | "tile" | "custom">("center");
  const [offsetX, setOffsetX] = useState(5); // % of width margin or custom placement X
  const [offsetY, setOffsetY] = useState(5); // % of height margin or custom placement Y

  // Output formats
  const [outputFormat, setOutputFormat] = useState<"png" | "jpeg" | "webp">("png");
  const [quality, setQuality] = useState(90);

  // Layout sizing tracking for drag ratios
  const [previewWidth, setPreviewWidth] = useState(300);
  const [isDragging, setIsDragging] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const logoInputRef = useRef<HTMLInputElement>(null);
  const previewContainerRef = useRef<HTMLDivElement>(null);

  const formatSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  const activeFile = files[activeIndex] || files[0] || null;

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

  // Base image change handler
  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    setErrorMessage(null);
    setSuccessMessage(null);
    const selectedFiles = e.target.files;
    if (!selectedFiles || selectedFiles.length === 0) return;

    const loadedFiles: TargetImage[] = [];
    for (let i = 0; i < selectedFiles.length; i++) {
      const file = selectedFiles[i];
      if (!file.type.startsWith("image/") || file.type === "image/svg+xml") {
        setErrorMessage("Please load raster images (JPEG, PNG or WebP) to watermark.");
        continue;
      }
      if (file.size > 20 * 1024 * 1024) {
        setErrorMessage(file.name + " exceeds the 20 MB per-image limit.");
        continue;
      }
      const currentBytes = files.reduce((sum, item) => sum + item.size, 0) +
        loadedFiles.reduce((sum, item) => sum + item.size, 0);
      if (files.length + loadedFiles.length >= 20 || currentBytes + file.size > 50 * 1024 * 1024) {
        setErrorMessage("You can add up to 20 images and 50 MB in total.");
        break;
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
        if (!width || !height || width * height > 40000000) {
          throw new Error("Image dimensions are invalid or exceed the 40-megapixel limit.");
        }
        const baseName = file.name.substring(0, file.name.lastIndexOf('.')) || file.name;

        loadedFiles.push({
          id: crypto.randomUUID(),
          name: baseName,
          size: file.size,
          dataUrl,
          width,
          height,
          watermarkedDataUrl: null,
          status: "idle"
        });
      } catch (err) {
        console.error(err);
        setErrorMessage(`Failed to decode base image: "${file.name}".`);
      }
    }

    if (loadedFiles.length > 0) {
      setFiles((prev) => {
        const nextList = [...prev, ...loadedFiles];
        // Autoselect first added file
        setActiveIndex(prev.length);
        return nextList;
      });
    }

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  // Logo upload change handler
  const handleLogoChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedLogo = e.target.files?.[0];
    if (!selectedLogo) return;

    if (!selectedLogo.type.startsWith("image/") || selectedLogo.type === "image/svg+xml") {
      setErrorMessage("Please upload a raster image file to use as a watermark.");
      return;
    }
    if (selectedLogo.size > 5 * 1024 * 1024) {
      setErrorMessage("Watermark logos must be 5 MB or smaller.");
      return;
    }

    try {
      const dataUrl = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => {
          if (typeof reader.result === "string") resolve(reader.result);
          else reject(new Error("The logo file returned no readable data."));
        };
        reader.onerror = () => reject(new Error("The logo file could not be read."));
        reader.onabort = () => reject(new Error("Logo file reading was cancelled."));
        reader.readAsDataURL(selectedLogo);
      });

      setLogoDataUrl(dataUrl);
      setLogoName(selectedLogo.name);
      setWatermarkType("image");
    } catch (err) {
      console.error(err);
      setErrorMessage("Failed to read chosen logo file.");
    }

    if (logoInputRef.current) {
      logoInputRef.current.value = "";
    }
  };

  const removeFile = (id: string) => {
    const freshList = files.filter((f) => f.id !== id);
    setFiles(freshList);
    setSuccessMessage(null);
    if (activeIndex >= freshList.length) {
      setActiveIndex(Math.max(0, freshList.length - 1));
    }
  };

  const clearAll = () => {
    setFiles([]);
    setActiveIndex(0);
    setErrorMessage(null);
    setSuccessMessage(null);
  };

  const removeLogo = () => {
    setLogoDataUrl(null);
    setLogoName("");
  };

  // Measure size of current preview dynamically on state update or trigger
  const updatePreviewSize = () => {
    if (previewContainerRef.current) {
      setPreviewWidth(previewContainerRef.current.clientWidth);
    }
  };

  useEffect(() => {
    updatePreviewSize();
    window.addEventListener("resize", updatePreviewSize);
    return () => window.removeEventListener("resize", updatePreviewSize);
  }, [files, activeIndex, watermarkType, logoDataUrl]);

  // Drag logic for watermark
  const handleStartDrag = (e: React.MouseEvent | React.TouchEvent) => {
    e.preventDefault();
    setIsDragging(true);
    setPlacement("custom");
  };

  useEffect(() => {
    if (!isDragging) return;

    const handleMove = (clientX: number, clientY: number) => {
      if (!previewContainerRef.current) return;
      const rect = previewContainerRef.current.getBoundingClientRect();
      
      // Compute raw coords inside preview container boundaries
      let x = clientX - rect.left;
      let y = clientY - rect.top;

      // Clamp coordinate percents from 0 to 100
      x = Math.max(0, Math.min(x, rect.width));
      y = Math.max(0, Math.min(y, rect.height));

      const pctX = Math.round((x / rect.width) * 100);
      const pctY = Math.round((y / rect.height) * 100);

      setOffsetX(pctX);
      setOffsetY(pctY);
    };

    const onMouseMove = (e: MouseEvent) => {
      handleMove(e.clientX, e.clientY);
    };

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        handleMove(e.touches[0].clientX, e.touches[0].clientY);
      }
    };

    const onEndDrag = () => {
      setIsDragging(false);
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onEndDrag);
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("touchend", onEndDrag);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onEndDrag);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onEndDrag);
    };
  }, [isDragging]);

  // Generate CSS style for active preview layer
  const getPreviewStyle = (): React.CSSProperties => {
    const opacity = (watermarkType === "text" ? textOpacity : logoOpacity) / 100;
    const rotation = watermarkType === "text" ? textRotation : logoRotation;

    const baseStyle: React.CSSProperties = {
      position: "absolute",
      opacity,
      cursor: isDragging ? "grabbing" : "grab",
      userSelect: "none",
      touchAction: "none",
    };

    if (placement === "tile") {
      return {};
    }

    let left = "50%";
    let top = "50%";
    let transform = `translate(-50%, -50%) rotate(${rotation}deg)`;

    switch (placement) {
      case "top-left":
        left = `${offsetX}%`;
        top = `${offsetY}%`;
        transform = `rotate(${rotation}deg)`;
        break;
      case "top-right":
        left = `calc(100% - ${offsetX}%)`;
        top = `${offsetY}%`;
        transform = `translate(-100%, 0) rotate(${rotation}deg)`;
        break;
      case "bottom-left":
        left = `${offsetX}%`;
        top = `calc(100% - ${offsetY}%)`;
        transform = `translate(0, -100%) rotate(${rotation}deg)`;
        break;
      case "bottom-right":
        left = `calc(100% - ${offsetX}%)`;
        top = `calc(100% - ${offsetY}%)`;
        transform = `translate(-100%, -100%) rotate(${rotation}deg)`;
        break;
      case "center":
        left = "50%";
        top = "50%";
        transform = `translate(-50%, -50%) rotate(${rotation}deg)`;
        break;
      case "custom":
      default:
        left = `${offsetX}%`;
        top = `${offsetY}%`;
        transform = `translate(-50%, -50%) rotate(${rotation}deg)`;
        break;
    }

    return {
      ...baseStyle,
      left,
      top,
      transform,
    };
  };

  // Primary rendering function dynamically drawn via Canvas
  const applyWatermark = (target: TargetImage): Promise<TargetImage> => {
    return new Promise((resolve) => {
      const baseImg = new Image();
      baseImg.onload = async () => {
        try {
          if (baseImg.naturalWidth * baseImg.naturalHeight > 40000000) {
            resolve({ ...target, status: "error", error: "Base image dimensions exceed the 40-megapixel limit." });
            return;
          }
          const canvas = document.createElement("canvas");
          const width = baseImg.naturalWidth;
          const height = baseImg.naturalHeight;
          canvas.width = width;
          canvas.height = height;

          const ctx = canvas.getContext("2d");
          if (!ctx) {
            resolve({ ...target, status: "error", error: "Failed to construct Canvas viewport." });
            return;
          }

          // 1. Draw base photo
          ctx.drawImage(baseImg, 0, 0, width, height);

          // Calculate watermark positioning
          const calculateCoordinates = (watermarkW: number, watermarkH: number) => {
            const marginX = width * (offsetX / 100);
            const marginY = height * (offsetY / 100);

            let x = 0;
            let y = 0;

            switch (placement) {
              case "top-left":
                x = marginX;
                y = marginY;
                break;
              case "top-right":
                x = width - watermarkW - marginX;
                y = marginY;
                break;
              case "bottom-left":
                x = marginX;
                y = height - watermarkH - marginY;
                break;
              case "bottom-right":
                x = width - watermarkW - marginX;
                y = height - watermarkH - marginY;
                break;
              case "custom":
                x = width * (offsetX / 100) - watermarkW / 2;
                y = height * (offsetY / 100) - watermarkH / 2;
                break;
              case "center":
              default:
                x = (width - watermarkW) / 2;
                y = (height - watermarkH) / 2;
                break;
            }
            return { x, y };
          };

          // 2. Add Text Watermark
          if (watermarkType === "text") {
            ctx.save();

            // Set size relative to high-res image width to maintain precise layout ratios
            const calculatedSize = Math.max(12, Math.round(width * (fontSizeRatio / 100)));
            ctx.font = `bold ${calculatedSize}px ${fontFamily}`;
            ctx.textBaseline = "middle";
            ctx.textAlign = "center";

            // Opacity & fill
            ctx.globalAlpha = textOpacity / 100;
            ctx.fillStyle = textColor;

            const textMetrics = ctx.measureText(watermarkText);
            const textWidth = textMetrics.width;
            const textHeight = calculatedSize;

            if (placement === "tile") {
              const spacingX = calculatedSize * 5;
              const spacingY = calculatedSize * 4;

              for (let currentX = -spacingX; currentX < width + spacingX; currentX += spacingX) {
                for (let currentY = -spacingY; currentY < height + spacingY; currentY += spacingY) {
                  ctx.save();
                  ctx.translate(currentX, currentY);
                  ctx.rotate((textRotation * Math.PI) / 180);
                  ctx.fillText(watermarkText, 0, 0);
                  ctx.restore();
                }
              }
            } else {
              const { x, y } = calculateCoordinates(textWidth, textHeight);
              const centerX = x + textWidth / 2;
              const centerY = y + textHeight / 2;

              ctx.translate(centerX, centerY);
              ctx.rotate((textRotation * Math.PI) / 180);
              ctx.fillText(watermarkText, 0, 0);
            }

            ctx.restore();
          }

          // 3. Add Image Watermark
          else if (watermarkType === "image" && logoDataUrl) {
            const logoImg = new Image();
            logoImg.onload = () => {
              if (logoImg.naturalWidth * logoImg.naturalHeight > 10000000) {
                resolve({ ...target, status: "error", error: "Watermark logo dimensions exceed the 10-megapixel limit." });
                return;
              }
              ctx.save();
              ctx.globalAlpha = logoOpacity / 100;

              // Compute logo dimensions relative of photo width
              const baseScaleWidth = width * (logoScaleRatio / 100);
              const scaleFactor = baseScaleWidth / logoImg.naturalWidth;
              const logoW = baseScaleWidth;
              const logoH = logoImg.naturalHeight * scaleFactor;

              if (placement === "tile") {
                const spacingX = logoW * 2.5;
                const spacingY = logoH * 2.5;

                for (let currentX = -spacingX; currentX < width + spacingX; currentX += spacingX) {
                  for (let currentY = -spacingY; currentY < height + spacingY; currentY += spacingY) {
                    ctx.save();
                    ctx.translate(currentX + logoW / 2, currentY + logoH / 2);
                    ctx.rotate((logoRotation * Math.PI) / 180);
                    ctx.drawImage(logoImg, -logoW / 2, -logoH / 2, logoW, logoH);
                    ctx.restore();
                  }
                }
              } else {
                const { x, y } = calculateCoordinates(logoW, logoH);
                const centerX = x + logoW / 2;
                const centerY = y + logoH / 2;

                ctx.translate(centerX, centerY);
                ctx.rotate((logoRotation * Math.PI) / 180);
                ctx.drawImage(logoImg, -logoW / 2, -logoH / 2, logoW, logoH);
              }

              ctx.restore();

              const mimeType = `image/${outputFormat}`;
              const qFactor = outputFormat === "png" ? undefined : quality / 100;
              const outputDataUrl = canvas.toDataURL(mimeType, qFactor);

              resolve({
                ...target,
                status: "success",
                watermarkedDataUrl: outputDataUrl
              });
            };

            logoImg.onerror = () => {
              resolve({ ...target, status: "error", error: "Logo file failed to draw." });
            };

            logoImg.src = logoDataUrl;
            return;
          }

          // Base execution return (for text mode)
          if (watermarkType === "text" || !logoDataUrl) {
            const mimeType = `image/${outputFormat}`;
            const qFactor = outputFormat === "png" ? undefined : quality / 100;
            const outputDataUrl = canvas.toDataURL(mimeType, qFactor);

            resolve({
              ...target,
              status: "success",
              watermarkedDataUrl: outputDataUrl
            });
          }

        } catch (err) {
          console.error(err);
          resolve({ ...target, status: "error", error: "Layout canvas drawing failed." });
        }
      };

      baseImg.onerror = () => {
        resolve({ ...target, status: "error", error: "Source photo load failed." });
      };

      baseImg.src = target.dataUrl;
    });
  };

  const handleProcessAll = async () => {
    if (files.length === 0) {
      setErrorMessage("Please load at least 1 image file to create watermark assets.");
      return;
    }

    if (watermarkType === "image" && !logoDataUrl) {
      setErrorMessage("Please load a branding graphic logo file first.");
      return;
    }

    setIsProcessing(true);
    setErrorMessage(null);
    setSuccessMessage(null);

    setFiles((prev) => prev.map((f) => f.status === "idle" || f.status === "error" ? { ...f, status: "rendering" } : f));

    try {
      const updatedFiles: TargetImage[] = [];
      for (const file of files) {
        const updated = await applyWatermark(file);
        updatedFiles.push(updated);
      }

      setFiles(updatedFiles);
      setSuccessMessage(`Applied watermarks on ${updatedFiles.filter(f => f.status === "success").length} assets successfully!`);
    } catch (err) {
      console.error(err);
      setErrorMessage("Failed to process bulk visual assets.");
    } finally {
      setIsProcessing(false);
    }
  };

  const downloadFile = (file: TargetImage) => {
    if (!file.watermarkedDataUrl) return;
    const link = document.createElement("a");
    link.href = file.watermarkedDataUrl;
    link.download = `${file.name}_marked.${outputFormat}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const downloadAll = () => {
    const successFiles = files.filter(f => f.status === "success" && f.watermarkedDataUrl);
    if (successFiles.length === 0) return;

    successFiles.forEach((file, index) => {
      setTimeout(() => {
        downloadFile(file);
      }, index * 200);
    });
  };

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-xl max-w-6xl mx-auto">
      {/* Title Header */}
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-3 bg-amber-50 rounded-2xl text-amber-500 shrink-0">
          <Settings className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-xl sm:text-2xl font-display font-extrabold text-slate-900">{batch5Image.watermarkTitle}</h2>
          <p className="text-slate-500 text-xs sm:text-sm">{batch5Image.watermarkDesc}</p>
        </div>
      </div>

      {/* Message banners */}
      {errorMessage && (
        <div className="p-4 bg-red-50 border border-red-105 rounded-2xl text-red-700 text-xs font-semibold flex items-start gap-2.5 mb-6">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{errorMessage}</span>
        </div>
      )}

      {successMessage && (
        <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-2xl text-emerald-700 text-xs font-semibold flex items-start gap-2.5 mb-6">
          <CheckCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{successMessage}</span>
        </div>
      )}

      {/* Main Sandbox Drag Drop upload */}
      <div className="border-2 border-dashed border-slate-200 hover:border-amber-400 rounded-2xl p-6 text-center transition-all relative group bg-slate-50/50 mb-7">
        <input
          type="file"
          multiple
          accept="image/*"
          onChange={handleFileChange}
          ref={fileInputRef}
          className="absolute inset-0 opacity-0 w-full h-full cursor-pointer z-10"
        />
        <div className="space-y-3">
          <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mx-auto shadow-sm border border-slate-100 group-hover:scale-110 transition-transform">
            <Upload className="w-5 h-5 text-slate-400 group-hover:text-amber-500" />
          </div>
          <div className="text-sm font-semibold text-slate-700">
            {batch5Image.dragDropOrClick}
          </div>
          <p className="text-slate-400 text-xs">
            {batch5Image.supportsFormats}
          </p>
        </div>
      </div>

      {files.length > 0 && activeFile && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT COLUMN: LIVE DRAGGABLE CANVAS PLAYGROUND */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                <Eye className="w-3.5 h-3.5 text-amber-500" /> {batch5Image.preview || "Live Interactive Preview"}
              </span>
              <span className="text-[10px] bg-amber-50 text-amber-700 font-mono font-bold px-2 py-0.5 rounded">
                {batch5Image.customDragCoordinates || "Drag to Move Watermark"}
              </span>
            </div>

            {/* Simulated Canvas Sandbox Device */}
            <div className="bg-slate-900 rounded-2xl p-4 flex flex-col items-center justify-center relative min-h-[350px] border border-slate-800 shadow-inner overflow-hidden select-none">
              {/* Grid backdrop styling */}
              <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)", backgroundSize: "16px 16px" }} />

              <div className="relative inline-block max-w-full rounded-xl overflow-hidden shadow-2xl border border-slate-700/50 select-none">
                {/* Source Photo Layer */}
                <div ref={previewContainerRef} className="relative max-w-full select-none">
                  <img
                    src={activeFile.dataUrl}
                    alt="Draggable Layer Source"
                    className="max-h-[350px] w-auto max-w-full block select-none pointer-events-none"
                    referrerPolicy="no-referrer"
                  />

                  {/* Positioning Overlays */}
                  {placement === "tile" ? (
                    <div className="absolute inset-0 grid grid-cols-3 grid-rows-3 gap-3 overflow-hidden pointer-events-none">
                      {Array.from({ length: 9 }).map((_, i) => (
                        <div key={i} className="flex items-center justify-center p-1">
                          <div
                            style={{
                              transform: `rotate(${watermarkType === "text" ? textRotation : logoRotation}deg)`,
                              color: textColor,
                              fontFamily: fontFamily === "monospace" ? "monospace" : fontFamily === "serif" ? "serif" : "sans-serif",
                              fontSize: `${Math.max(6, previewWidth * (fontSizeRatio / 150))}px`,
                              fontWeight: "bold",
                              opacity: (watermarkType === "text" ? textOpacity : logoOpacity) / 100,
                              whiteSpace: "nowrap",
                            }}
                            className="text-center truncate max-w-full"
                          >
                            {watermarkType === "text" ? (
                              watermarkText || "Watermark"
                            ) : logoDataUrl ? (
                              <img
                                src={logoDataUrl}
                                alt="logo tile"
                                className="max-w-full h-auto object-contain inline-block"
                                style={{ width: `${logoScaleRatio * 1.5}%`, minWidth: "12px" }}
                                referrerPolicy="no-referrer"
                              />
                            ) : (
                              "No Logo"
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    /* Absolute Interactive Handle Frame */
                    <div
                      onMouseDown={handleStartDrag}
                      onTouchStart={handleStartDrag}
                      style={getPreviewStyle()}
                      className={`group select-none relative p-2 rounded hover:ring-2 hover:ring-dashed hover:ring-amber-400 hover:bg-amber-400/5 ${isDragging ? "ring-2 ring-dashed ring-amber-500 bg-amber-500/10 cursor-grabbing" : "cursor-grab"}`}
                    >
                      {/* Interactive Drag Points */}
                      <div className="absolute -top-1 -left-1 w-2.5 h-2.5 bg-amber-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow" />
                      <div className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-amber-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow" />
                      <div className="absolute -bottom-1 -left-1 w-2.5 h-2.5 bg-amber-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow" />
                      <div className="absolute -bottom-1 -right-1 w-2.5 h-2.5 bg-amber-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow" />
                      
                      {/* Watermark Inner Graphic Element */}
                      {watermarkType === "text" ? (
                        <span
                          style={{
                            fontSize: `${Math.max(8, previewWidth * (fontSizeRatio / 100))}px`,
                            color: textColor,
                            fontFamily: fontFamily === "monospace" ? "monospace" : fontFamily === "serif" ? "serif" : "sans-serif",
                            fontWeight: "bold",
                            whiteSpace: "nowrap",
                          }}
                          className="select-none pointer-events-none antialiased block drop-shadow-sm"
                        >
                          {watermarkText || "Watermark Sample"}
                        </span>
                      ) : logoDataUrl ? (
                        <img
                          src={logoDataUrl}
                          alt="Branding Watermark Overlay"
                          style={{ width: `${logoScaleRatio + 5}%`, minWidth: "24px" }}
                          className="h-auto object-contain block select-none pointer-events-none"
                          referrerPolicy="no-referrer"
                        />
                      ) : (
                        <span className="text-[10px] font-bold text-slate-400 bg-slate-800 px-2 py-1 rounded shadow">
                          No Logo Loaded
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* Slider details */}
              {placement !== "tile" && (
                <div className="mt-3.5 text-center text-[10px] font-mono text-slate-400 select-none flex items-center gap-2">
                  <Move className="w-3.5 h-3.5 text-amber-500" />
                  <span>X: {offsetX}% | Y: {offsetY}%</span>
                  <span className="text-slate-700">•</span>
                  <span>Active Photo: {activeFile.width} × {activeFile.height} px</span>
                </div>
              )}
            </div>

            {/* Multiple files carousel selectors */}
            {files.length > 1 && (
              <div className="space-y-1.5">
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">{batch10.selectPreviewPhoto}</label>
                <div className="flex gap-2 overflow-x-auto pb-1.5 scrollbar-thin">
                  {files.map((file, idx) => (
                    <button
                      key={file.id}
                      onClick={() => setActiveIndex(idx)}
                      className={`flex items-center space-x-1.5 p-1.5 rounded-xl border shrink-0 text-left transition ${activeIndex === idx ? "bg-amber-50 border-amber-300 text-amber-800 font-bold" : "bg-white border-slate-200 text-slate-500 hover:bg-slate-50"}`}
                    >
                      <img src={file.dataUrl} className="w-6 h-6 rounded object-cover" alt="mini icon" referrerPolicy="no-referrer" />
                      <span className="text-[10px] truncate max-w-[80px]">{file.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* RIGHT COLUMN: CONTROLS PALETTE */}
          <div className="lg:col-span-7 space-y-6">
            <div className="p-5 bg-slate-50 border border-slate-200 rounded-2xl space-y-6">
              
              {/* Category togglers */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-3.5">
                <div className="flex items-center space-x-2 text-slate-700">
                  <Sliders className="w-4 h-4 text-amber-500" />
                  <span className="text-xs font-bold uppercase tracking-widest font-mono">{batch10.specificationDeck}</span>
                </div>
                
                {/* Toggle watermark type */}
                <div className="flex bg-slate-200 rounded-lg p-0.5 text-xs font-semibold shrink-0">
                  <button
                    type="button"
                    onClick={() => setWatermarkType("text")}
                    className={`px-3 py-1.5 rounded-md transition-all flex items-center gap-1.5 ${watermarkType === "text" ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-850"}`}
                  >
                    <Type className="w-3.5 h-3.5 animate-pulse" /> {batch5Image.textClaims || "Text Claims"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setWatermarkType("image")}
                    className={`px-3 py-1.5 rounded-md transition-all flex items-center gap-1.5 ${watermarkType === "image" ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-850"}`}
                  >
                    <ImageIcon className="w-3.5 h-3.5" /> {batch5Image.imageLogo || "Image Logo"}
                  </button>
                </div>
              </div>

              {/* Type configurations */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                
                {/* Left controls panel */}
                <div className="space-y-4">
                  {watermarkType === "text" ? (
                    <>
                      {/* Text prompt */}
                      <div className="space-y-1.5">
                        <label className="block text-xs font-bold text-slate-500">{batch10.stampClaimText}</label>
                        <input
                          type="text"
                          value={watermarkText}
                          onChange={(e) => setWatermarkText(e.target.value)}
                          placeholder="© 2026 Studio"
                          className="w-full text-xs p-2.5 bg-white border border-slate-250 focus:outline-none focus:border-amber-400 rounded-lg font-semibold text-slate-800 shadow-sm"
                        />
                      </div>

                      {/* Font pairing parameters */}
                      <div className="grid grid-cols-2 gap-2.5">
                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-slate-500">{batch10.colorHex}</label>
                          <div className="flex items-center space-x-1.5">
                            <input
                              type="color"
                              value={textColor}
                              onChange={(e) => setTextColor(e.target.value)}
                              className="w-8 h-8 rounded border border-slate-300 cursor-pointer bg-transparent py-0 px-0 shrink-0"
                            />
                            <input
                              type="text"
                              value={textColor}
                              onChange={(e) => setTextColor(e.target.value)}
                              className="w-full text-[10px] p-2 bg-white border border-slate-200 focus:outline-none rounded-md font-mono"
                            />
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-slate-500">{batch5Image.font || "Font"}</label>
                          <select
                            value={fontFamily}
                            onChange={(e) => setFontFamily(e.target.value)}
                            className="w-full text-xs p-2.5 bg-white border border-slate-200 focus:outline-none rounded-lg font-semibold text-slate-800"
                          >
                            <option value="sans-serif">{batch10.modernSans}</option>
                            <option value="serif">{batch10.classicSerif}</option>
                            <option value="monospace">{batch10.techMono}</option>
                          </select>
                        </div>
                      </div>

                      {/* Font factors & rotations */}
                      <div className="grid grid-cols-2 gap-3.5">
                        <div className="space-y-1">
                          <div className="flex justify-between items-center text-xs">
                            <label className="font-bold text-slate-500">{batch10.sizeRatio}</label>
                            <span className="font-mono text-[10px] font-bold text-amber-600">{fontSizeRatio}%</span>
                          </div>
                          <input
                            type="range"
                            min="2"
                            max="20"
                            step="0.5"
                            value={fontSizeRatio}
                            onChange={(e) => setFontSizeRatio(parseFloat(e.target.value) || 6)}
                            className="w-full accent-amber-500 cursor-pointer"
                          />
                        </div>

                        <div className="space-y-1">
                          <div className="flex justify-between items-center text-xs">
                            <label className="font-bold text-slate-500">{batch10.rotation}</label>
                            <span className="font-mono text-[10px] font-bold text-amber-600">{textRotation}°</span>
                          </div>
                          <input
                            type="range"
                            min="-180"
                            max="180"
                            step="5"
                            value={textRotation}
                            onChange={(e) => setTextRotation(parseInt(e.target.value) || 0)}
                            className="w-full accent-amber-500 cursor-pointer"
                          />
                        </div>
                      </div>

                      {/* Opacity */}
                      <div className="space-y-1">
                        <div className="flex justify-between items-center text-xs">
                          <label className="font-bold text-slate-500">{batch10.textOpacity}</label>
                          <span className="font-mono text-[10px] font-bold text-amber-600">{textOpacity}%</span>
                        </div>
                        <input
                          type="range"
                          min="10"
                          max="100"
                          step="5"
                          value={textOpacity}
                          onChange={(e) => setTextOpacity(parseInt(e.target.value) || 45)}
                          className="w-full accent-amber-500 cursor-pointer"
                        />
                      </div>
                    </>
                  ) : (
                    <>
                      {/* Logo loader */}
                      <div className="space-y-1.5">
                        <label className="block text-xs font-bold text-slate-500">{batch10.watermarkLogoGraphic}</label>
                        {logoDataUrl ? (
                          <div className="flex items-center justify-between p-2 bg-white border border-slate-200 rounded-xl shadow-sm">
                            <div className="flex items-center space-x-2 min-w-0">
                              <img
                                src={logoDataUrl}
                                alt="logo icon mini"
                                className="w-8 h-8 rounded border object-contain bg-slate-50"
                                referrerPolicy="no-referrer"
                              />
                              <span className="text-[10px] font-bold text-slate-600 truncate max-w-[120px]">{logoName}</span>
                            </div>
                            <button
                              type="button"
                              onClick={removeLogo}
                              className="p-1 rounded-lg hover:bg-red-50 hover:text-red-650 text-slate-400 transition"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        ) : (
                          <div className="border border-slate-250 border-dashed rounded-xl p-3 text-center bg-white relative hover:bg-slate-50 transition-colors">
                            <input
                              type="file"
                              accept="image/*"
                              onChange={handleLogoChange}
                              ref={logoInputRef}
                              className="absolute inset-0 opacity-0 w-full h-full cursor-pointer"
                            />
                            <p className="text-[11px] font-bold text-slate-500 flex items-center justify-center gap-1.5">
                              <ImageIcon className="w-4 h-4 text-amber-500" /> {batch5Image.uploadLogo || "Upload PNG / SVG Logo"}
                            </p>
                          </div>
                        )}
                      </div>

                      {/* Logo scaling & rotation */}
                      <div className="grid grid-cols-2 gap-3.5">
                        <div className="space-y-1">
                          <div className="flex justify-between items-center text-xs">
                            <label className="font-bold text-slate-500">{batch10.logoScale}</label>
                            <span className="font-mono text-[10px] font-bold text-amber-600">{logoScaleRatio}%</span>
                          </div>
                          <input
                            type="range"
                            min="5"
                            max="50"
                            step="1"
                            value={logoScaleRatio}
                            disabled={!logoDataUrl}
                            onChange={(e) => setLogoScaleRatio(parseInt(e.target.value) || 15)}
                            className="w-full accent-amber-500 cursor-pointer disabled:opacity-40"
                          />
                        </div>

                        <div className="space-y-1">
                          <div className="flex justify-between items-center text-xs">
                            <label className="font-bold text-slate-500">{batch10.logoRotation}</label>
                            <span className="font-mono text-[10px] font-bold text-amber-600">{logoRotation}°</span>
                          </div>
                          <input
                            type="range"
                            min="-180"
                            max="180"
                            step="5"
                            value={logoRotation}
                            disabled={!logoDataUrl}
                            onChange={(e) => setLogoRotation(parseInt(e.target.value) || 0)}
                            className="w-full accent-amber-500 cursor-pointer disabled:opacity-40"
                          />
                        </div>
                      </div>

                      {/* Logo opacity */}
                      <div className="space-y-1">
                        <div className="flex justify-between items-center text-xs">
                          <label className="font-bold text-slate-500">{batch10.logoOpacity}</label>
                          <span className="font-mono text-[10px] font-bold text-amber-600">{logoOpacity}%</span>
                        </div>
                        <input
                          type="range"
                          min="10"
                          max="100"
                          step="5"
                          value={logoOpacity}
                          disabled={!logoDataUrl}
                          onChange={(e) => setLogoOpacity(parseInt(e.target.value) || 55)}
                          className="w-full accent-amber-500 cursor-pointer disabled:opacity-40"
                        />
                      </div>
                    </>
                  )}
                </div>

                {/* Right controls panel: Positioning & format presets */}
                <div className="space-y-4">
                  
                  {/* Position grid */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-500">{batch10.coordinatePreset}</label>
                    <div className="grid grid-cols-3 gap-1.5">
                      {[
                        { label: batch5Image.topLeft || "Top Left", val: "top-left" },
                        { label: batch5Image.topRight || "Top Right", val: "top-right" },
                        { label: batch5Image.center || "Center", val: "center" },
                        { label: batch5Image.bottomLeft || "Bottom L", val: "bottom-left" },
                        { label: batch5Image.bottomRight || "Bottom R", val: "bottom-right" },
                        { label: batch5Image.tiledRepeat || "Tiled Repeat", val: "tile" },
                      ].map((cell) => (
                        <button
                          key={cell.val}
                          type="button"
                          onClick={() => {
                            setPlacement(cell.val as any);
                            // Set standardized offsets for standard bounds
                            if (cell.val !== "custom") {
                              setOffsetX(5);
                              setOffsetY(5);
                            }
                          }}
                          className={`text-[10px] font-bold py-2 border rounded-lg transition-all ${placement === cell.val ? "bg-slate-900 border-slate-900 text-white shadow-sm" : "bg-white border-slate-200 text-slate-600 hover:bg-slate-100"}`}
                        >
                          {cell.label}
                        </button>
                      ))}
                    </div>
                    
                    {/* Visual drag prompt indicator trigger */}
                    <button
                      type="button"
                      onClick={() => {
                        setPlacement("custom");
                        setOffsetX(45);
                        setOffsetY(45);
                      }}
                      className={`w-full py-2 border rounded-lg text-xs font-bold transition flex items-center justify-center gap-1.5 ${placement === "custom" ? "bg-amber-500 border-amber-600 text-white" : "bg-amber-50/50 border-amber-100/80 text-amber-800 hover:bg-amber-50"}`}
                    >
                      <Move className="w-3.5 h-3.5" /> 🎯 {batch5Image.customDragCoordinates || "Custom Drag Coordinates"}
                    </button>
                  </div>

                  {/* Offset values if custom or preset offset supports it */}
                  {placement !== "center" && placement !== "tile" && (
                    <div className="grid grid-cols-2 gap-3.5">
                      <div className="space-y-1">
                        <div className="flex justify-between items-center text-xs">
                          <label className="font-bold text-slate-500">{batch10.horizontalX}</label>
                          <span className="font-mono text-[10px] font-bold text-amber-600">{offsetX}%</span>
                        </div>
                        <input
                          type="range"
                          min="0"
                          max="100"
                          step="1"
                          value={offsetX}
                          onChange={(e) => setOffsetX(parseInt(e.target.value) || 0)}
                          className="w-full accent-amber-500 cursor-pointer"
                        />
                      </div>

                      <div className="space-y-1">
                        <div className="flex justify-between items-center text-xs">
                          <label className="font-bold text-slate-500">{batch10.verticalY}</label>
                          <span className="font-mono text-[10px] font-bold text-amber-600">{offsetY}%</span>
                        </div>
                        <input
                          type="range"
                          min="0"
                          max="100"
                          step="1"
                          value={offsetY}
                          onChange={(e) => setOffsetY(parseInt(e.target.value) || 0)}
                          className="w-full accent-amber-500 cursor-pointer"
                        />
                      </div>
                    </div>
                  )}

                  {/* Formats settings */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold text-slate-500">{batch10.saveFormat}</label>
                      <select
                        value={outputFormat}
                        onChange={(e) => setOutputFormat(e.target.value as any)}
                        className="w-full text-xs p-2.5 bg-white border border-slate-200 focus:outline-none rounded-lg font-semibold text-slate-800"
                      >
                        <option value="png">PNG (.png)</option>
                        <option value="jpeg">JPEG (.jpg)</option>
                        <option value="webp">WebP (.webp)</option>
                      </select>
                    </div>

                    {outputFormat !== "png" && (
                      <div className="space-y-1.5">
                        <label className="block text-xs font-bold text-slate-500">{batch10.qualityRatio}</label>
                        <select
                          value={quality}
                          onChange={(e) => setQuality(parseInt(e.target.value) || 90)}
                          className="w-full text-xs p-2.5 bg-white border border-slate-200 focus:outline-none rounded-lg font-mono font-semibold text-slate-800"
                        >
                          <option value={95}>95%</option>
                          <option value={90}>90%</option>
                          <option value={80}>80%</option>
                        </select>
                      </div>
                    )}
                  </div>

                </div>

              </div>
            </div>

            {/* Asset management list queue */}
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                <span className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest">
                  {batch5Image.selectFiles} ({files.length})
                </span>
                <button
                  type="button"
                  onClick={clearAll}
                  className="text-xs font-bold text-red-500 hover:text-red-700 transition cursor-pointer"
                >
                  {batch5Image.clear}
                </button>
              </div>

              {/* Added asset list lines */}
              <div className="space-y-2.5 max-h-[250px] overflow-y-auto pr-1 scrollbar-thin">
                {files.map((file, idx) => (
                  <div
                    key={file.id}
                    className={`flex flex-col sm:flex-row sm:items-center justify-between p-3 rounded-2xl border transition-colors gap-3 ${activeIndex === idx ? "bg-amber-50/40 border-amber-200" : "bg-slate-50 hover:bg-slate-100/50 border-slate-200/50"}`}
                  >
                    <div className="flex items-center space-x-3 min-w-0 cursor-pointer" onClick={() => setActiveIndex(idx)}>
                      <img
                        src={file.watermarkedDataUrl || file.dataUrl}
                        alt="Asset thumbnail preview"
                        className="w-10 h-10 rounded-lg border border-slate-200 object-cover shrink-0 bg-neutral-150"
                        referrerPolicy="no-referrer"
                      />
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-slate-700 truncate max-w-xs">{file.name}.{outputFormat}</p>
                        <div className="flex flex-wrap items-center gap-1.5 text-[10px] text-slate-400 font-mono mt-0.5">
                          <span>{formatSize(file.size)}</span>
                          <span>•</span>
                          <span>{file.width} × {file.height} px</span>
                          {file.status === "success" && (
                            <>
                              <span className="text-slate-300">•</span>
                              <span className="text-emerald-500 font-extrabold bg-emerald-50 px-1 py-0.2 rounded text-[9px]">{batch10.stampingApplied}</span>
                            </>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end space-x-2 shrink-0">
                      <div className="text-[10px] font-bold mr-1">
                        {file.status === "rendering" && (
                          <span className="text-amber-500 flex items-center gap-1">
                            <RefreshCw className="w-3 animate-spin" /> {batch5Image.processing}
                          </span>
                        )}
                        {file.status === "error" && (
                          <span className="text-red-500">{file.error || "Failed"}</span>
                        )}
                        {file.status === "success" && (
                          <span className="text-emerald-600 flex items-center gap-1">
                            <Check className="w-3.5 h-3.5" /> {batch5Image.stampingApplied || "Stamp Perfect"}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center space-x-1.5">
                        {file.status === "success" && file.watermarkedDataUrl ? (
                          <button
                            type="button"
                            onClick={() => downloadFile(file)}
                            className="p-1 px-2.5 text-xs font-bold rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white flex items-center gap-1 shadow-sm border border-emerald-550 cursor-pointer"
                          >
                            <Download className="w-3 h-3" /> {batch5Image.downloadImage}
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={async () => {
                              setFiles(prev => prev.map(f => f.id === file.id ? { ...f, status: "rendering" } : f));
                              const updated = await applyWatermark(file);
                              setFiles(prev => prev.map(f => f.id === file.id ? updated : f));
                            }}
                            disabled={file.status === "rendering" || isProcessing}
                            className="p-1 px-2 text-xs font-bold rounded-lg bg-white hover:bg-slate-100 border border-slate-205 text-slate-600 disabled:opacity-40 cursor-pointer"
                          >
                            {batch5Image.stampingApplied || "Stamp"}
                          </button>
                        )}

                        <button
                          type="button"
                          onClick={() => removeFile(file.id)}
                          disabled={file.status === "rendering" || isProcessing}
                          className="p-1.5 rounded-lg bg-white hover:bg-red-50 hover:text-red-650 border border-slate-200 text-slate-400 disabled:opacity-40 cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Action buttons panel */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-3">
                <button
                  type="button"
                  onClick={handleProcessAll}
                  disabled={files.length === 0 || isProcessing}
                  className="bg-amber-500 hover:bg-amber-550 active:bg-amber-600 text-white font-bold py-3 px-5 rounded-xl transition shadow hover:shadow-md flex items-center justify-center space-x-2 text-xs sm:text-sm disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed"
                >
                  {isProcessing ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      <span>{batch5Image.processing}</span>
                    </>
                  ) : (
                    <>
                      <RotateCw className="w-4 h-4" />
                      <span>{batch5Image.stampAllWatermarks || "Apply to All Images"} ({files.length})</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={downloadAll}
                  disabled={files.filter(f => f.status === "success").length === 0}
                  className="bg-slate-900 hover:bg-slate-800 disabled:bg-slate-100 disabled:text-slate-400 font-bold py-3 px-5 rounded-xl transition text-white border border-slate-800 flex items-center justify-center space-x-2 text-xs sm:text-sm disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed"
                >
                  <Download className="w-4 h-4" />
                  <span>{batch5Image.downloadAll}</span>
                </button>
              </div>

            </div>
          </div>

        </div>
      )}
    </div>
  );
}
