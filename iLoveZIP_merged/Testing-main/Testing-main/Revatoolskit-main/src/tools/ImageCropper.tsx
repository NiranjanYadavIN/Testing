import React, { useState, useRef, useEffect } from "react";
import { Upload, Download, Crop, Maximize2, Move, Layout, RefreshCw } from "lucide-react";
import { useI18n } from "../i18n/context";

export default function ImageCropper() {
  const { batch5Image } = useI18n();
  const [file, setFile] = useState<File | null>(null);
  const [imageUrl, setImageUrl] = useState<string>("");
  const [dimensions, setDimensions] = useState<{ width: number; height: number }>({ width: 0, height: 0 });

  // Crop values inside percentages (0 to 100)
  const [crop, setCrop] = useState({
    x: 10,
    y: 10,
    width: 80,
    height: 80,
  });

  const [aspectRatio, setAspectRatio] = useState<string>("free"); // "free", "1:1", "16:9", "4:3", "9:16"
  const [previewUrl, setPreviewUrl] = useState<string>("");

  const fileInputRef = useRef<HTMLInputElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  // Resize/Drag states
  const isInteracting = useRef<boolean>(false);
  const interactionType = useRef<"drag" | "tl" | "tr" | "bl" | "br" | null>(null);
  const startPointer = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const startCrop = useRef<{ x: number; y: number; width: number; height: number }>({ x: 0, y: 0, width: 0, height: 0 });
  const aspectRatioRef = useRef<string>(aspectRatio);

  useEffect(() => {
    aspectRatioRef.current = aspectRatio;
  }, [aspectRatio]);

  useEffect(() => {
    return () => {
      if (imageUrl) URL.revokeObjectURL(imageUrl);
    };
  }, [imageUrl]);

  const handlePointerDown = (
    e: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>,
    type: "drag" | "tl" | "tr" | "bl" | "br"
  ) => {
    e.stopPropagation();
    
    const clientX = "touches" in e ? e.touches[0].clientX : e.clientX;
    const clientY = "touches" in e ? e.touches[0].clientY : e.clientY;

    isInteracting.current = true;
    interactionType.current = type;
    startPointer.current = { x: clientX, y: clientY };
    startCrop.current = { ...crop };

    document.addEventListener("mousemove", handlePointerMove);
    document.addEventListener("mouseup", handlePointerUp);
    document.addEventListener("touchmove", handlePointerMove, { passive: false });
    document.addEventListener("touchend", handlePointerUp);
  };

  const handlePointerMove = (e: MouseEvent | TouchEvent) => {
    if (!isInteracting.current || !imgRef.current) return;

    if (e.cancelable) {
      e.preventDefault();
    }

    const clientX = "touches" in e ? e.touches[0].clientX : e.clientX;
    const clientY = "touches" in e ? e.touches[0].clientY : e.clientY;

    const imgRect = imgRef.current.getBoundingClientRect();
    if (imgRect.width === 0 || imgRect.height === 0) return;

    const deltaX = clientX - startPointer.current.x;
    const deltaY = clientY - startPointer.current.y;

    const pctDeltaX = (deltaX / imgRect.width) * 100;
    const pctDeltaY = (deltaY / imgRect.height) * 100;

    const type = interactionType.current;
    const initial = startCrop.current;
    const currentAspectRatio = aspectRatioRef.current;

    setCrop(() => {
      let nextCrop = { ...initial };

      let targetRatio = 1;
      if (currentAspectRatio === "1:1") targetRatio = 1;
      else if (currentAspectRatio === "16:9") targetRatio = 16 / 9;
      else if (currentAspectRatio === "4:3") targetRatio = 4 / 3;
      else if (currentAspectRatio === "9:16") targetRatio = 9 / 16;

      if (type === "drag") {
        const nextX = Math.max(0, Math.min(100 - initial.width, initial.x + pctDeltaX));
        const nextY = Math.max(0, Math.min(100 - initial.height, initial.y + pctDeltaY));
        nextCrop = {
          x: Math.round(nextX),
          y: Math.round(nextY),
          width: initial.width,
          height: initial.height,
        };
      } else {
        let newX = initial.x;
        let newY = initial.y;
        let newW = initial.width;
        let newH = initial.height;

        if (currentAspectRatio === "free") {
          if (type === "br") {
            newW = Math.max(10, Math.min(100 - initial.x, initial.width + pctDeltaX));
            newH = Math.max(10, Math.min(100 - initial.y, initial.height + pctDeltaY));
          } else if (type === "bl") {
            const possibleW = initial.width - pctDeltaX;
            newW = Math.max(10, Math.min(initial.x + initial.width, possibleW));
            newX = initial.x + initial.width - newW;
            newH = Math.max(10, Math.min(100 - initial.y, initial.height + pctDeltaY));
          } else if (type === "tr") {
            newW = Math.max(10, Math.min(100 - initial.x, initial.width + pctDeltaX));
            const possibleH = initial.height - pctDeltaY;
            newH = Math.max(10, Math.min(initial.y + initial.height, possibleH));
            newY = initial.y + initial.height - newH;
          } else if (type === "tl") {
            const possibleW = initial.width - pctDeltaX;
            newW = Math.max(10, Math.min(initial.x + initial.width, possibleW));
            newX = initial.x + initial.width - newW;

            const possibleH = initial.height - pctDeltaY;
            newH = Math.max(10, Math.min(initial.y + initial.height, possibleH));
            newY = initial.y + initial.height - newH;
          }
        } else {
          if (type === "br") {
            newW = Math.max(10, Math.min(100 - initial.x, initial.width + pctDeltaX));
            newH = newW / targetRatio;
            if (initial.y + newH > 100) {
              newH = 100 - initial.y;
              newW = newH * targetRatio;
            }
          } else if (type === "bl") {
            const maxW = initial.x + initial.width;
            newW = Math.max(10, Math.min(maxW, initial.width - pctDeltaX));
            newX = initial.x + initial.width - newW;
            newH = newW / targetRatio;
            if (initial.y + newH > 100) {
              newH = 100 - initial.y;
              newW = newH * targetRatio;
              newX = initial.x + initial.width - newW;
            }
          } else if (type === "tr") {
            newW = Math.max(10, Math.min(100 - initial.x, initial.width + pctDeltaX));
            newH = newW / targetRatio;
            const maxY = initial.y + initial.height;
            if (maxY - newH < 0) {
              newH = maxY;
              newW = newH * targetRatio;
            }
            newY = maxY - newH;
          } else if (type === "tl") {
            const maxW = initial.x + initial.width;
            newW = Math.max(10, Math.min(maxW, initial.width - pctDeltaX));
            newH = newW / targetRatio;
            const maxY = initial.y + initial.height;
            if (maxY - newH < 0) {
              newH = maxY;
              newW = newH * targetRatio;
            }
            newX = initial.x + initial.width - newW;
            newY = maxY - newH;
          }
        }

        nextCrop = {
          x: Math.round(newX),
          y: Math.round(newY),
          width: Math.round(newW),
          height: Math.round(newH),
        };
      }

      return nextCrop;
    });
  };

  const handlePointerUp = () => {
    isInteracting.current = false;
    interactionType.current = null;
    document.removeEventListener("mousemove", handlePointerMove);
    document.removeEventListener("mouseup", handlePointerUp);
    document.removeEventListener("touchmove", handlePointerMove);
    document.removeEventListener("touchend", handlePointerUp);
  };

  useEffect(() => {
    return () => {
      document.removeEventListener("mousemove", handlePointerMove);
      document.removeEventListener("mouseup", handlePointerUp);
      document.removeEventListener("touchmove", handlePointerMove);
      document.removeEventListener("touchend", handlePointerUp);
    };
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const processFile = (file: File) => {
    if (!file.type.startsWith("image/") || file.type === "image/svg+xml") {
      alert("Please upload a raster image file.");
      return;
    }
    if (file.size > 20 * 1024 * 1024) {
      alert("Images must be 20 MB or smaller.");
      return;
    }
    const url = URL.createObjectURL(file);
    setImageUrl(url);
    setFile(file);

    const img = new Image();
    img.onload = () => {
      if (img.naturalWidth * img.naturalHeight > 20000000) {
        alert("Image dimensions exceed the 20-megapixel processing limit.");
        setImageUrl("");
        setFile(null);
        return;
      }
      setDimensions({ width: img.width, height: img.height });
      // Reset default crop values
      setCrop({ x: 10, y: 10, width: 80, height: 80 });
      setAspectRatio("free");
    };
    img.onerror = () => {
      alert("The selected image could not be decoded.");
      setImageUrl("");
      setFile(null);
    };
    img.src = url;
  };

  // Adjust aspect ratio locks
  const applyAspectRatio = (ratio: string) => {
    setAspectRatio(ratio);
    if (ratio === "free") return;

    let targetRatio = 1;
    if (ratio === "1:1") targetRatio = 1;
    else if (ratio === "16:9") targetRatio = 16 / 9;
    else if (ratio === "4:3") targetRatio = 4 / 3;
    else if (ratio === "9:16") targetRatio = 9 / 16;

    // Calculate maximum available boundaries keeping proportions centered
    let newWidth = crop.width;
    let newHeight = crop.width / targetRatio;

    if (newHeight > 100 - crop.y) {
      newHeight = 100 - crop.y;
      newWidth = newHeight * targetRatio;
    }

    if (newWidth > 100 - crop.x) {
      newWidth = 100 - crop.x;
      newHeight = newWidth / targetRatio;
    }

    setCrop(prev => ({
      ...prev,
      width: Math.round(Math.min(100, Math.max(10, newWidth))),
      height: Math.round(Math.min(100, Math.max(10, newHeight))),
    }));
  };

  // Dynamically redraw preview
  const updateCropPreview = () => {
    if (!imageUrl || dimensions.width === 0) return;

    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const sourceX = (crop.x / 100) * dimensions.width;
      const sourceY = (crop.y / 100) * dimensions.height;
      const sourceWidth = (crop.width / 100) * dimensions.width;
      const sourceHeight = (crop.height / 100) * dimensions.height;

      canvas.width = sourceWidth;
      canvas.height = sourceHeight;

      ctx.drawImage(
        img,
        sourceX,
        sourceY,
        sourceWidth,
        sourceHeight,
        0,
        0,
        sourceWidth,
        sourceHeight
      );

      setPreviewUrl(canvas.toDataURL("image/png"));
    };
    img.src = imageUrl;
  };

  // Run update preview when crop params or imageUrl modify
  useEffect(() => {
    if (imageUrl) {
      updateCropPreview();
    }
  }, [crop, imageUrl, dimensions]);

  const handleSliderChange = (param: "x" | "y" | "width" | "height", val: number) => {
    setCrop(prev => {
      const nextCrop = { ...prev, [param]: val };

      // Ensure boundaries are preserved
      if (param === "x") {
        if (nextCrop.x + nextCrop.width > 100) {
          nextCrop.width = 100 - nextCrop.x;
        }
      }
      if (param === "y") {
        if (nextCrop.y + nextCrop.height > 100) {
          nextCrop.height = 100 - nextCrop.y;
        }
      }
      if (param === "width") {
        if (nextCrop.x + nextCrop.width > 100) {
          nextCrop.x = 100 - nextCrop.width;
        }
      }
      if (param === "height") {
        if (nextCrop.y + nextCrop.height > 100) {
          nextCrop.y = 100 - nextCrop.height;
        }
      }

      // If aspect ratio is locked and with/height gets adjusted, calculate sister property
      if (aspectRatio !== "free") {
        let ratio = 1;
        if (aspectRatio === "1:1") ratio = 1;
        else if (aspectRatio === "16:9") ratio = 16 / 9;
        else if (aspectRatio === "4:3") ratio = 4 / 3;
        else if (aspectRatio === "9:16") ratio = 9 / 16;

        if (param === "width" || param === "x") {
          nextCrop.height = Math.round(nextCrop.width / ratio);
          if (nextCrop.y + nextCrop.height > 100) {
            nextCrop.y = 100 - nextCrop.height;
          }
        } else if (param === "height" || param === "y") {
          nextCrop.width = Math.round(nextCrop.height * ratio);
          if (nextCrop.x + nextCrop.width > 100) {
            nextCrop.x = 100 - nextCrop.width;
          }
        }
      }

      return nextCrop;
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-4" id="image-cropper-app">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left config form & parameters panel */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Layout className="w-5 h-5 text-indigo-600" /> {batch5Image.aspectRatio}
            </h2>

            <div className="grid grid-cols-3 gap-2 mb-6">
              {[
                { label: batch5Image.aspectFree, val: "free" },
                { label: "1:1 Square", val: "1:1" },
                { label: "16:9 Wide", val: "16:9" },
                { label: "4:3 Photo", val: "4:3" },
                { label: "9:16 Vertical", val: "9:16" },
              ].map((item) => (
                <button
                  key={item.val}
                  type="button"
                  onClick={() => applyAspectRatio(item.val)}
                  className={`py-2 px-1 text-xs font-semibold rounded-lg border text-center transition-all cursor-pointer ${
                    aspectRatio === item.val
                      ? "bg-indigo-50 border-indigo-500 text-indigo-700"
                      : "border-gray-200 text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2 border-t border-gray-50 pt-4">
              <Move className="w-5 h-5 text-indigo-600" /> {batch5Image.cropArea}
            </h2>

            <div className="space-y-4">
              {/* Width Slider */}
              <div>
                <div className="flex justify-between items-center text-xs text-gray-600 mb-1">
                  <span>{batch5Image.width}</span>
                  <span className="font-bold">{crop.width}%</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="100"
                  value={crop.width}
                  onChange={(e) => handleSliderChange("width", parseInt(e.target.value))}
                  className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                />
              </div>

              {/* Height Slider */}
              <div>
                <div className="flex justify-between items-center text-xs text-gray-600 mb-1">
                  <span>{batch5Image.height}</span>
                  <span className="font-bold">{crop.height}%</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="100"
                  value={crop.height}
                  disabled={aspectRatio !== "free"}
                  onChange={(e) => handleSliderChange("height", parseInt(e.target.value))}
                  className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600 disabled:opacity-55"
                />
              </div>

              {/* X Offset */}
              <div>
                <div className="flex justify-between items-center text-xs text-gray-600 mb-1">
                  <span>Horizontal Offset (X)</span>
                  <span className="font-bold">{crop.x}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max={Math.max(0, 100 - crop.width)}
                  value={crop.x}
                  onChange={(e) => handleSliderChange("x", parseInt(e.target.value))}
                  className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                />
              </div>

              {/* Y Offset */}
              <div>
                <div className="flex justify-between items-center text-xs text-gray-600 mb-1">
                  <span>Vertical Offset (Y)</span>
                  <span className="font-bold">{crop.y}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max={Math.max(0, 100 - crop.height)}
                  value={crop.y}
                  onChange={(e) => handleSliderChange("y", parseInt(e.target.value))}
                  className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right Preview Columns (Split into Loaded Image overlay & live cropped result) */}
        <div className="lg:col-span-8 space-y-6">
          {!file ? (
            <div
              onClick={() => fileInputRef.current?.click()}
              className="bg-white border-2 border-dashed border-gray-200 rounded-2xl p-12 text-center hover:border-indigo-400 cursor-pointer transition-all h-[400px] flex flex-col justify-center items-center group shadow-sm"
              id="cropper-dropper"
            >
              <div className="w-16 h-16 rounded-full bg-indigo-50 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Crop className="w-8 h-8 text-indigo-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-1">{batch5Image.uploadImage}</h3>
              <p className="text-sm text-gray-500 max-w-sm mx-auto mb-4">
                {batch5Image.dragDropOrClick}
              </p>
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                accept="image/*"
                className="hidden"
              />
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              
              {/* Crop Frame Selection Viewport (Col span 7) */}
              <div className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm md:col-span-7 flex flex-col">
                <span className="text-xs font-bold text-gray-400 uppercase mb-3 block">1. {batch5Image.cropArea}</span>
                
                <div className="relative bg-gray-950 rounded-xl overflow-hidden min-h-[350px] w-full flex items-center justify-center p-6 border border-gray-800">
                  <div className="relative inline-block">
                    <img
                      ref={imgRef}
                      src={imageUrl || undefined}
                      alt="Target cropper standard"
                      className="max-h-[320px] w-auto max-w-full block select-none rounded-lg"
                    />
                    {/* Glowing overlapping frame bounds selector layer */}
                    <div
                      onMouseDown={(e) => handlePointerDown(e, "drag")}
                      onTouchStart={(e) => handlePointerDown(e, "drag")}
                      className="absolute border-2 border-dashed border-indigo-400 bg-indigo-500/10 shadow-[0_0_15px_rgba(99,102,241,0.5)] cursor-move pointer-events-auto"
                      style={{
                        left: `${crop.x}%`,
                        top: `${crop.y}%`,
                        width: `${crop.width}%`,
                        height: `${crop.height}%`,
                      }}
                    >
                      {/* Top Left Handle */}
                      <div
                        onMouseDown={(e) => handlePointerDown(e, "tl")}
                        onTouchStart={(e) => handlePointerDown(e, "tl")}
                        className="absolute top-0 left-0 w-6 h-6 -translate-x-3 -translate-y-3 flex items-center justify-center cursor-nwse-resize group pointer-events-auto z-10"
                      >
                        <div className="w-3.5 h-3.5 bg-indigo-500 rounded-full border-2 border-white shadow-md group-hover:scale-120 transition-transform"></div>
                      </div>

                      {/* Top Right Handle */}
                      <div
                        onMouseDown={(e) => handlePointerDown(e, "tr")}
                        onTouchStart={(e) => handlePointerDown(e, "tr")}
                        className="absolute top-0 right-0 w-6 h-6 translate-x-3 -translate-y-3 flex items-center justify-center cursor-nesw-resize group pointer-events-auto z-10"
                      >
                        <div className="w-3.5 h-3.5 bg-indigo-500 rounded-full border-2 border-white shadow-md group-hover:scale-120 transition-transform"></div>
                      </div>

                      {/* Bottom Left Handle */}
                      <div
                        onMouseDown={(e) => handlePointerDown(e, "bl")}
                        onTouchStart={(e) => handlePointerDown(e, "bl")}
                        className="absolute bottom-0 left-0 w-6 h-6 -translate-x-3 translate-y-3 flex items-center justify-center cursor-nesw-resize group pointer-events-auto z-10"
                      >
                        <div className="w-3.5 h-3.5 bg-indigo-500 rounded-full border-2 border-white shadow-md group-hover:scale-120 transition-transform"></div>
                      </div>

                      {/* Bottom Right Handle */}
                      <div
                        onMouseDown={(e) => handlePointerDown(e, "br")}
                        onTouchStart={(e) => handlePointerDown(e, "br")}
                        className="absolute bottom-0 right-0 w-6 h-6 translate-x-3 translate-y-3 flex items-center justify-center cursor-nwse-resize group pointer-events-auto z-10"
                      >
                        <div className="w-3.5 h-3.5 bg-indigo-500 rounded-full border-2 border-white shadow-md group-hover:scale-120 transition-transform"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Dynamic Live Result Viewport (Col span 5) */}
              <div className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm md:col-span-5 flex flex-col justify-between">
                <div>
                  <span className="text-xs font-bold text-gray-400 uppercase mb-3 block">2. {batch5Image.cropPreview}</span>
                  <div className="bg-gray-50 border border-gray-100 checkerboard rounded-xl overflow-hidden min-h-[200px] flex items-center justify-center p-2">
                    <img
                      src={previewUrl || undefined}
                      alt="Crop Result preview frame"
                      className="max-h-[220px] object-contain rounded-lg shadow-sm"
                    />
                  </div>
                </div>

                <div className="mt-6 space-y-3">
                  <button
                    type="button"
                    onClick={() => {
                      setFile(null);
                      setImageUrl("");
                      setPreviewUrl("");
                    }}
                    className="w-full py-2.5 px-5 border border-gray-200 text-gray-600 text-sm font-semibold rounded-xl hover:bg-gray-50 transition-colors cursor-pointer"
                  >
                    {batch5Image.clear}
                  </button>
                  {!previewUrl ? (
                    <button
                      disabled
                      className="w-full inline-flex items-center justify-center py-2.5 px-6 bg-indigo-400 text-white text-sm font-semibold rounded-xl tracking-wide gap-2 cursor-not-allowed opacity-75"
                    >
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      {batch5Image.processing}
                    </button>
                  ) : (
                    <a
                      href={previewUrl}
                      download={`cropped_${file.name || "image"}.png`}
                      className="w-full inline-flex items-center justify-center py-2.5 px-6 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-xl tracking-wide gap-2 transition-transform active:scale-95 cursor-pointer"
                    >
                      <Download className="w-4 h-4" />
                      {batch5Image.downloadResult}
                    </a>
                  )}
                </div>
              </div>

            </div>
          )}
        </div>
      </div>
    </div>
  );
}
