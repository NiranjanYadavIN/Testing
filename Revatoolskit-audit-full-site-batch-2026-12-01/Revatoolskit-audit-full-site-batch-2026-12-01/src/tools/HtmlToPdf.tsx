import * as React from "react";
import { useState, useRef, useEffect } from "react";
import { 
  Code, 
  RefreshCw, 
  CheckCircle, 
  Info,
  Globe,
  UploadCloud,
  FileUp,
  SlidersHorizontal,
  ChevronDown,
  Trash2,
  FileDown,
  Settings,
  Download,
  ExternalLink
} from "lucide-react";
import { useI18n } from "../i18n";
import { getExtraToolTranslations } from "../i18n/extra-tool-translations";
import { sanitizeHtmlForPdf } from "../lib/sanitize-html-for-pdf";

type WorkspaceTab = "code" | "file";

export default function HtmlToPdf() {
  const { lang, ws, batch14 } = useI18n();
  const pdfT = getExtraToolTranslations(lang);
  const [activeTab, setActiveTab] = useState<WorkspaceTab>("code");
  const [htmlCode, setHtmlCode] = useState(() => `<!DOCTYPE html>
<html>
<head>
  <style>
    body {
      font-family: 'Helvetica Neue', Arial, sans-serif;
      padding: 30px;
      color: #334155;
      background-color: #f8fafc;
      margin: 0;
    }
    .card {
      background: white;
      padding: 35px;
      border-radius: 16px;
      border-top: 6px solid #f59e0b;
      box-shadow: 0 4px 20px rgba(0,0,0,0.06);
      max-width: 650px;
      margin: 0 auto;
    }
    h1 {
      font-size: 28px;
      color: #0f172a;
      margin-top: 0;
      margin-bottom: 12px;
      font-weight: 800;
      letter-spacing: -0.025em;
    }
    p {
      font-size: 14px;
      line-height: 1.6;
      color: #475569;
      margin-bottom: 16px;
    }
    .badge {
      display: inline-block;
      background: #fef3c7;
      color: #d97706;
      padding: 6px 14px;
      border-radius: 9999px;
      font-size: 12px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      margin-bottom: 20px;
    }
    .features {
      margin-top: 25px;
      padding-top: 20px;
      border-top: 1px solid #e2e8f0;
    }
    .feature-item {
      display: flex;
      align-items: center;
      font-size: 13px;
      color: #1e293b;
      margin-bottom: 8px;
      font-weight: 500;
    }
    .feature-icon {
      color: #f59e0b;
      margin-right: 8px;
      font-weight: bold;
    }
  </style>
</head>
<body>
  <div class="card">
    <span class="badge">${batch14.secureConverter}</span>
    <h1>${batch14.convertHtmlToPristinePdf}</h1>
    <p>This is a real-time, sandbox-powered HTML engine. You can paste any modern HTML layout with CSS styles here to generate high-fidelity vectors instantly and securely.</p>
    
    <div class="features">
      <div class="feature-item">
        <span class="feature-icon">✓</span> Complete Client-Side Isolation
      </div>
      <div class="feature-item">
        <span class="feature-icon">✓</span> Beautiful CSS Rendering Support
      </div>
      <div class="feature-item">
        <span class="feature-icon">✓</span> Fast Vector Calculation Loop
      </div>
    </div>
  </div>
</body>
</html>`);
  
  // File Upload states
  const [dragActive, setDragActive] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);


  
  // Document Parameters
  const [paperFormat, setPaperFormat] = useState<"a4" | "letter" | "legal" | "a3">("a4");
  const [orientation, setOrientation] = useState<"portrait" | "landscape">("portrait");
  const [margin, setMargin] = useState<"0" | "10" | "20" | "30">("10");
  const [customCss, setCustomCss] = useState("");
  
  // Interactive UI configurations
  const [showAdvanceOptions, setShowAdvanceOptions] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [errorLogs, setErrorLogs] = useState("");
  const [successConfetti, setSuccessConfetti] = useState(false);

  const [pdfBlobUrl, setPdfBlobUrl] = useState<string | null>(null);
  const [pdfFileName, setPdfFileName] = useState<string>("");

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Invalidate previously generated PDF download since layout parameters mutated.
  // The URL lifecycle effect below handles revoking the previous URL.
  useEffect(() => {
    if (pdfBlobUrl) {
      setPdfBlobUrl(null);
    }
    setSuccessConfetti(false);
  }, [htmlCode, customCss, activeTab, paperFormat, orientation, margin]);

  // Revoke each generated object URL when it is replaced or the component unmounts.
  // Depending on the URL avoids closing over the initial null state.
  useEffect(() => {
    if (!pdfBlobUrl) return;
    return () => URL.revokeObjectURL(pdfBlobUrl);
  }, [pdfBlobUrl]);

  // Upload/FileReader integration
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
  };

  const processUploadedFile = (file: File) => {
    if (!file) return;
    const maxFileSizeBytes = 5 * 1024 * 1024;
    if (file.size > maxFileSizeBytes) {
      setErrorLogs("File is too large. Please choose a file smaller than 5 MB.");
      setUploadedFile(null);
      setUploadProgress(0);
      return;
    }
    if (!/\.(html?|txt)$/i.test(file.name)) {
      setErrorLogs("Only .html, .htm, or .txt files are supported.");
      setUploadedFile(null);
      setUploadProgress(0);
      return;
    }

    setUploadedFile(file);
    setErrorLogs("");
    setUploadProgress(0);

    // Report actual file-reading progress instead of simulating completion.
    const reader = new FileReader();
    reader.onprogress = (event) => {
      if (event.lengthComputable) {
        setUploadProgress(Math.round((event.loaded / event.total) * 100));
      }
    };
    reader.onload = (event) => {
      if (typeof event.target?.result === "string") {
        setHtmlCode(event.target.result);
        setUploadProgress(100);
      }
    };
    reader.onerror = () => {
      setErrorLogs("The selected file could not be read. Please try another HTML file.");
      setUploadedFile(null);
      setUploadProgress(0);
    };
    reader.readAsText(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processUploadedFile(e.dataTransfer.files[0]);
    }
  };

  const handleManualBrowse = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processUploadedFile(e.target.files[0]);
    }
  };



  // Convert PDF
  const triggerConversion = async () => {
    let sandboxForCleanup: HTMLDivElement | null = null;
    if (!htmlCode.trim()) {
      setErrorLogs(ws.emptyInputError || "Cannot convert empty HTML layers. Please paste or upload code.");
      return;
    }
    setIsGenerating(true);
    setStatusMessage("Generating PDF format...");
    setErrorLogs("");
    setSuccessConfetti(false);

    try {
      setStatusMessage("Loading engine modules (Dynamic Import)...");
      const html2canvas = (await import("html2canvas")).default;
      const { jsPDF } = await import("jspdf");

      const sandbox = document.createElement("div");
      sandboxForCleanup = sandbox;
      sandbox.style.position = "absolute";
      sandbox.style.left = "-9999px";
      sandbox.style.top = "-9999px";
      
      let widthPx = 794; // Baseline A4 px limits (96DPI representation)
      let heightPx = 1123; 

      if (paperFormat === "letter") {
        widthPx = 816;
        heightPx = 1056;
      } else if (paperFormat === "legal") {
        widthPx = 816;
        heightPx = 1344;
      } else if (paperFormat === "a3") {
        widthPx = 1123;
        heightPx = 1587;
      }

      if (orientation === "landscape") {
        const temp = widthPx;
        widthPx = heightPx;
        heightPx = temp;
      }

      sandbox.style.width = `${widthPx}px`;
      sandbox.style.minHeight = `${heightPx}px`;
      sandbox.style.backgroundColor = "#ffffff";
      sandbox.style.padding = `${margin}mm`;
      sandbox.style.boxSizing = "border-box";

      let finalHtmlStr = htmlCode;
      if (customCss.trim() !== "") {
        finalHtmlStr = `<style>${customCss}</style>${finalHtmlStr}`;
      }
      sandbox.innerHTML = sanitizeHtmlForPdf(finalHtmlStr);

      document.body.appendChild(sandbox);
      
      setStatusMessage(pdfT.loadingAssets || "Loading page assets & styles...");
      try {
        await document.fonts.ready;
      } catch (e) {
        console.warn("Font loading completion check bypassed", e);
      }

      const sandboxImgs = Array.from(sandbox.querySelectorAll("img"));
      if (sandboxImgs.length > 0) {
        await Promise.all(
          sandboxImgs.map((img) => {
            if (img.complete) return Promise.resolve();
            return new Promise<void>((resolve) => {
              img.onload = () => resolve();
              img.onerror = () => resolve();
            });
          })
        );
      }

      const pdfOrientation = orientation === "portrait" ? "p" : "l";
      let pdf = new jsPDF({
        orientation: pdfOrientation,
        unit: "mm",
        format: paperFormat
      });

      const pageWidthMM = pdf.internal.pageSize.getWidth();
      const pageHeightMM = pdf.internal.pageSize.getHeight();

      // Dynamically calculate exact, highly precise page height represented in sandbox CSS pixels
      const sandboxWidth = sandbox.offsetWidth || widthPx;
      const pageHInPx = pageHeightMM * (sandboxWidth / pageWidthMM);

      // Optimize page-breaks automatically to prevent splitting headers/paragraphs/cards in half
      setStatusMessage(pdfT.optimizingBoundaries || "Optimizing page boundaries...");
      const applyPageBreaks = (container: HTMLDivElement, pageH: number) => {
        // Query block-level tags, tables, grids, and customized container wrappers
        const elements = container.querySelectorAll(
          "p, div, h1, h2, h3, h4, h5, h6, li, img, tr, td, pre, blockquote, hr, section, article, .card, .feature-item, [class*='card'], [class*='item']"
        );
        const elementsArr = Array.from(elements) as HTMLElement[];
        const insertedBeforeSet = new Set<HTMLElement>();
        
        for (let i = 0; i < elementsArr.length; i++) {
          const el = elementsArr[i];
          if (!container.contains(el) || el.offsetHeight === 0) continue;
          
          // Verify it represents a block, flex, grid, or list display to avoid inserting spacers before inline formatting (like bold/spans)
          const display = window.getComputedStyle(el).display;
          const isInline = display.includes("inline") && !display.includes("block") && !display.includes("flex");
          if (isInline) continue;

          let targetEl = el;
          
          // If this element resides inside a table row, target the parent tr to prevent dividing table rows in half
          const parentTr = el.closest("tr");
          if (parentTr && container.contains(parentTr)) {
            targetEl = parentTr;
          }

          // If the element is a list item or nested inside one, target the entire list item
          const parentLi = el.closest("li");
          if (parentLi && container.contains(parentLi)) {
            targetEl = parentLi;
          }

          // Prevent duplicate spacer insertion before the same container element
          if (insertedBeforeSet.has(targetEl)) continue;

          const containerRect = container.getBoundingClientRect();
          const rect = targetEl.getBoundingClientRect();
          
          const elTop = rect.top - containerRect.top;
          const elBottom = rect.bottom - containerRect.top;
          const elHeight = rect.height;
          
          // If the element is larger than a single page, split is unavoidable; let it wrap naturally
          if (elHeight >= pageH) continue;
          
          const pageIndex = Math.floor(elTop / pageH);
          const nextPageBoundary = (pageIndex + 1) * pageH;
          
          // Support manual page-break annotations
          const isManualBreak = targetEl.classList.contains("page-break") || 
            targetEl.style.pageBreakBefore === "always" || 
            targetEl.style.breakBefore === "always" || 
            targetEl.style.breakBefore === "page";
          
          // Use a robust safety padding buffer to protect line-heights and descenders (g, y, j, p, q)
          const safetyBuffer = 8;
          if (isManualBreak || (elBottom + safetyBuffer > nextPageBoundary && elTop < nextPageBoundary)) {
            const spacerHeight = nextPageBoundary - elTop;
            if (spacerHeight > 1) {
              const spacer = document.createElement("div");
              spacer.style.height = `${spacerHeight}px`;
              spacer.style.minHeight = `${spacerHeight}px`;
              spacer.style.maxHeight = `${spacerHeight}px`;
              spacer.style.flex = `0 0 ${spacerHeight}px`;
              spacer.style.width = "100%";
              spacer.style.display = "block";
              spacer.style.clear = "both";
              spacer.style.pointerEvents = "none";
              spacer.style.margin = "0";
              spacer.style.padding = "0";
              spacer.className = "pdf-page-break-spacer";
              targetEl.parentNode?.insertBefore(spacer, targetEl);
              insertedBeforeSet.add(targetEl);
            }
          }
        }
      };

      applyPageBreaks(sandbox, pageHInPx);

      if (typeof window !== "undefined") {
        (window as any).html2canvas = html2canvas;
      }

      setStatusMessage("Writing text-selectable vector layers...");

      try {
        await new Promise<void>((resolve, reject) => {
          pdf.html(sandbox, {
            x: 0,
            y: 0,
            width: pageWidthMM,
            windowWidth: sandboxWidth,
            autoPaging: "text",
            html2canvas: {
              useCORS: true,
              allowTaint: true,
              scale: 2,
              backgroundColor: "#ffffff",
              logging: false
            },
            callback: function (doc) {
              pdf = doc;
              resolve();
            }
          }).catch((err) => reject(err));
        });
      } catch (htmlSelectableError) {
        console.warn("Fallback to image-based PDF generation due to:", htmlSelectableError);
        setStatusMessage("Rasterizing markup coordinates (high-fidelity fallback)...");
        
        pdf = new jsPDF({
          orientation: pdfOrientation,
          unit: "mm",
          format: paperFormat
        });

        const canvas = await html2canvas(sandbox, {
          scale: 2, 
          useCORS: true,
          allowTaint: true,
          backgroundColor: "#ffffff",
          logging: false
        });

        setStatusMessage("Writing fallback raster layers...");

        const canvasWidth = canvas.width;
        const canvasHeight = canvas.height;
        const computedRatio = canvasHeight / canvasWidth;
        const computedHeightMM = pageWidthMM * computedRatio;

        if (computedHeightMM <= pageHeightMM) {
          const imgData = canvas.toDataURL("image/jpeg", 0.95);
          pdf.addImage(imgData, "JPEG", 0, 0, pageWidthMM, computedHeightMM);
        } else {
          const imgData = canvas.toDataURL("image/jpeg", 0.95);
          let leftHeightMM = computedHeightMM;
          let axisPosition = 0;

          while (leftHeightMM > 0) {
            pdf.addImage(imgData, "JPEG", 0, axisPosition, pageWidthMM, computedHeightMM);
            leftHeightMM -= pageHeightMM;
            axisPosition -= pageHeightMM;
            if (leftHeightMM > 0) {
              pdf.addPage();
            }
          }
        }
      }

      document.body.removeChild(sandbox);
      
      const blob = pdf.output("blob");
      const url = URL.createObjectURL(blob);
      const documentFileName = `RevaTools-Document-${new Date().getTime()}.pdf`;
      
      setPdfBlobUrl(url);
      setPdfFileName(documentFileName);
      setSuccessConfetti(true);
      setStatusMessage("");
    } catch (err: any) {
      console.error(err);
      setErrorLogs("Failed to convert: " + err.message + "\nPlease verify your HTML tag declarations and embedded stylesheets.");
      setStatusMessage("");
    } finally {
      if (sandboxForCleanup?.parentNode) {
        sandboxForCleanup.parentNode.removeChild(sandboxForCleanup);
      }
      setIsGenerating(false);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto w-full" id="html-to-pdf-converter-saas-root">
      
      {/* ACTIVE WORKSPACE (CENTERED) */}
      <div className="flex flex-col space-y-4">
        
        {/* HIGH-CONVERTING ELEGANT TABS (LIKE PDFCROWD) */}
        <div className="bg-white border border-slate-200 rounded-2xl p-1.5 shadow-sm">
          <div className="grid grid-cols-2 gap-1">
            
            <button
              onClick={() => {
                setActiveTab("code");
                setErrorLogs("");
              }}
              className={`flex items-center justify-center space-x-2 py-3 px-3 rounded-xl transition-all cursor-pointer ${
                activeTab === "code"
                  ? "bg-slate-900 font-bold text-white shadow-md"
                  : "text-slate-500 hover:text-slate-900 hover:bg-slate-50"
              }`}
            >
              <Code className="w-4 h-4 shrink-0" />
              <span className="text-xs md:text-sm font-semibold whitespace-nowrap">
                {pdfT.codeTab || ws.codeTab || "HTML Code"}
              </span>
            </button>

            <button
              onClick={() => {
                setActiveTab("file");
                setErrorLogs("");
              }}
              className={`flex items-center justify-center space-x-2 py-3 px-3 rounded-xl transition-all cursor-pointer ${
                activeTab === "file"
                  ? "bg-slate-900 font-bold text-white shadow-md"
                  : "text-slate-500 hover:text-slate-900 hover:bg-slate-50"
              }`}
            >
              <UploadCloud className="w-4 h-4 shrink-0" />
              <span className="text-xs md:text-sm font-semibold whitespace-nowrap">
                {pdfT.fileTab || ws.fileTab || "HTML File"}
              </span>
            </button>
            
          </div>
        </div>

        {/* ACTIVE CONTENT CARD WITH EXACTLY THEIR WORKSPACE */}
        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-4 md:p-6 flex flex-col space-y-4">
          
          {activeTab === "code" && (
            <div className="flex flex-col space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                  {pdfT.pasteHtml || ws.pasteCode || "PASTE HTML CODE:"}
                </span>
                <button
                  onClick={() => setHtmlCode("")}
                  className="p-1 px-2 text-slate-400 hover:text-red-500 rounded-md transition-colors text-xs flex items-center space-x-1 hover:bg-slate-50 cursor-pointer"
                  title="Clear editor code"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>{pdfT.clear || ws.clear || "Clear"}</span>
                </button>
              </div>
              
              <div className="relative rounded-xl overflow-hidden border border-slate-200">
                <textarea
                  value={htmlCode}
                  onChange={(e) => setHtmlCode(e.target.value)}
                  placeholder="<!-- Paste your HTML markup code here with custom style definitions... -->"
                  className="w-full h-[380px] p-4 bg-slate-950 text-emerald-400 font-mono text-xs md:text-sm leading-relaxed focus:outline-none select-text border-0"
                  id="html-editor-textarea"
                />
              </div>
              <p className="text-[11px] leading-relaxed text-slate-500 mt-2">
                For safety, scripts, event handlers, frames and forms are removed before PDF rendering. External image URLs may still load, without sending a referrer URL.
              </p>
            </div>
          )}

          {activeTab === "file" && (
            <div className="flex flex-col space-y-4">
              <div>
                <h3 className="font-semibold text-slate-800 text-sm">{pdfT.uploadLocalHtml || ws.uploadFile || "Upload Local HTML Source"}</h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  {pdfT.dragAndDropPrompt || ws.dragAndDropFile || "Drag and drop your single page files or click inside to browse."}
                </p>
              </div>

              <div
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`border-2 border-dashed rounded-xl p-8 flex flex-col items-center justify-center text-center cursor-pointer transition-all ${
                  dragActive 
                    ? "border-amber-500 bg-amber-50/20" 
                    : "border-slate-300 hover:border-amber-500 hover:bg-slate-50/50"
                }`}
              >
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleManualBrowse}
                  accept=".html,.htm,.txt"
                  className="hidden"
                />
                
                <FileUp className="w-10 h-10 text-slate-400 mb-2" />
                <p className="text-xs font-semibold text-slate-800">
                  {uploadedFile ? uploadedFile.name : (pdfT.selectOrDragFile || ws.selectOrDragFile || "Select or drag file here")}
                </p>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  {pdfT.supportedFormats || ws.dragFileNotice || "Supports standard .html, .htm, .txt (Max 5MB)"}
                </p>

                {uploadedFile && (
                  <div className="mt-3 w-full max-w-xs bg-slate-100 rounded-full h-1 overflow-hidden">
                    <div 
                      className="bg-amber-500 h-full transition-all duration-300"
                      style={{ width: `${uploadProgress}%` }}
                    />
                  </div>
                )}
              </div>

              {uploadedFile && uploadProgress >= 100 && (
                <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                  <p className="text-xs text-emerald-800 font-medium">{(pdfT.loadedSuccessfully || ws.fileLoadedSuccess || "Loaded successfully!")} ({htmlCode.length} chars)</p>
                </div>
              )}
            </div>
          )}



          {/* ACTION TRIGGERS RIGHT BELOW INPUT FOR EASY USABILITY */}
          <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3">
            
            {/* PRIMARY HIGH IMPACT CONVERT BUTTON */}
            <button
              onClick={triggerConversion}
              disabled={isGenerating || !htmlCode.trim()}
              className={`w-full sm:w-auto px-8 py-3.5 rounded-xl font-display font-bold text-sm tracking-wider uppercase flex items-center justify-center space-x-2 transition-all shadow-md active:scale-95 cursor-pointer ${
                isGenerating || !htmlCode.trim()
                  ? "bg-slate-200 text-slate-400 cursor-not-allowed shadow-none"
                  : "bg-amber-500 text-slate-950 hover:bg-amber-600 shadow-amber-500/15 font-extrabold"
              }`}
            >
              {isGenerating ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>{pdfT.converting || ws.converting || "CONVERTING..."}</span>
                </>
              ) : (
                <>
                  <FileDown className="w-4 h-4" />
                  <span>{pdfT.convertToPdf || ws.convertToPdf || "CONVERT TO PDF"}</span>
                </>
              )}
            </button>

            {/* ADVANCED SETTINGS WITH GEAR ICON ⚙️ */}
            <button
              onClick={() => setShowAdvanceOptions(!showAdvanceOptions)}
              className={`w-full sm:w-auto px-4 py-3 rounded-xl border flex items-center justify-center space-x-2 text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                showAdvanceOptions
                  ? "bg-slate-100 border-slate-400 text-slate-900"
                  : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
              }`}
            >
              <Settings className={`w-4 h-4 shrink-0 ${showAdvanceOptions ? "rotate-45" : ""} transition-transform`} />
              <span>{pdfT.options || ws.options || "Options"} ⚙️</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${showAdvanceOptions ? "rotate-180" : ""}`} />
            </button>

          </div>

          {/* EXPANDABLE DYNAMIC ADVANCED OPTIONS */}
          {showAdvanceOptions && (
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 md:p-5 mt-4 space-y-4 animate-fade-in">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                
                {/* Paper Format */}
                <div className="flex flex-col space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest text-[11px]">
                    {pdfT.paperFormat || ws.paperFormat || "Paper Format"}
                  </label>
                  <select
                    value={paperFormat}
                    onChange={(e: any) => setPaperFormat(e.target.value)}
                    className="w-full text-xs font-semibold bg-white border border-slate-200 p-2.5 rounded-lg text-slate-800 focus:border-amber-500 focus:outline-none"
                  >
                    <option value="a4">A4 (210 x 297mm)</option>
                    <option value="letter">US Letter (8.5 x 11 in)</option>
                    <option value="legal">US Legal (8.5 x 14 in)</option>
                    <option value="a3">A3 Dimensions</option>
                  </select>
                </div>

                {/* Orientation */}
                <div className="flex flex-col space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest text-[11px]">
                    {pdfT.orientation || ws.orientation || "Orientation"}
                  </label>
                  <div className="flex space-x-1">
                    <button
                      onClick={() => setOrientation("portrait")}
                      className={`flex-1 py-2 text-xs font-semibold border rounded-lg transition-all ${
                        orientation === "portrait"
                          ? "bg-slate-900 border-slate-900 text-white font-bold"
                          : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
                      }`}
                    >
                      {pdfT.portrait || ws.portrait || "Portrait"}
                    </button>
                    <button
                      onClick={() => setOrientation("landscape")}
                      className={`flex-1 py-2 text-xs font-semibold border rounded-lg transition-all ${
                        orientation === "landscape"
                          ? "bg-slate-900 border-slate-900 text-white font-bold"
                          : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
                      }`}
                    >
                      {pdfT.landscape || ws.landscape || "Landscape"}
                    </button>
                  </div>
                </div>

                {/* Margins */}
                <div className="flex flex-col space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest text-[11px]">
                    {pdfT.margins || ws.margins || "Margins"}
                  </label>
                  <select
                    value={margin}
                    onChange={(e: any) => setMargin(e.target.value)}
                    className="w-full text-xs font-semibold bg-white border border-slate-200 p-2.5 rounded-lg text-slate-800 focus:border-amber-500 focus:outline-none"
                  >
                    <option value="0">{ws.none || "0mm (None)"}</option>
                    <option value="10">{ws.compact || "10mm (Compact)"}</option>
                    <option value="20">{ws.normal || "20mm (Standard)"}</option>
                    <option value="30">{ws.wide || "30mm (Wide)"}</option>
                  </select>
                </div>

              </div>

              {/* Overriding Custom Styles Area */}
              <div className="pt-3 border-t border-slate-200 flex flex-col space-y-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex justify-between">
                  <span>{pdfT.customCssOverrides || ws.customCss || "Custom CSS Overrides (Optional)"}</span>
                </label>
                <textarea
                  value={customCss}
                  onChange={(e) => setCustomCss(e.target.value)}
                  placeholder="/* Custom style override helper. e.g.\n  body { background: #fff !important; }\n*/"
                  className="w-full h-[60px] p-2 bg-white border border-slate-200 rounded-lg font-mono text-xs text-slate-700 focus:border-amber-500 focus:outline-none resize-none"
                />
              </div>
            </div>
          )}

          {/* Status updates / diagnostics messages */}
          {statusMessage && (
            <p className="text-center font-mono text-[11px] font-bold text-slate-500 animate-pulse bg-slate-50 p-2 rounded-lg">
              {statusMessage}
            </p>
          )}

          {pdfBlobUrl && successConfetti && (
            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 flex flex-col space-y-3 animate-fade-in-up">
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
                <span className="text-sm font-bold text-emerald-950">{pdfT.pdfCompiledSuccess || ws.pdfCompiledSuccess || "PDF Compiled Successfully!"}</span>
              </div>
              <p className="text-xs text-emerald-700 leading-normal">
                {pdfT.renderNotice || ws.pdfSandboxRenderNotice || "Your markup was rendered securely in local sandbox. Choose below to open and preview the document or save it to your local device."}
              </p>
              <div className="grid grid-cols-2 gap-2 pt-1">
                <button
                  onClick={() => {
                    if (pdfBlobUrl) {
                      window.open(pdfBlobUrl, "_blank");
                    }
                  }}
                  className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs uppercase tracking-wider rounded-lg flex items-center justify-center space-x-1.5 transition-all active:scale-95 cursor-pointer shadow-sm border border-slate-300"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>{pdfT.openPdf || ws.openPdf || "Open PDF"}</span>
                </button>
                
                <button
                  onClick={() => {
                    if (pdfBlobUrl) {
                      const link = document.createElement("a");
                      link.href = pdfBlobUrl;
                      link.download = pdfFileName || "document.pdf";
                      document.body.appendChild(link);
                      link.click();
                      document.body.removeChild(link);
                    }
                  }}
                  className="px-4 py-2.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-black text-xs uppercase tracking-wider rounded-lg flex items-center justify-center space-x-1.5 transition-all active:scale-95 cursor-pointer shadow-sm"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>{pdfT.downloadPdf || ws.download || "Download"}</span>
                </button>
              </div>
            </div>
          )}

          {errorLogs && (
            <pre className="bg-red-50 text-red-700 p-3 rounded-xl text-[10px] border border-red-200 font-mono overflow-auto whitespace-pre-wrap">
              {errorLogs}
            </pre>
          )}

        </div>

      </div>

      {/* FOOTER TRANSLATION CONTEXT BANNER */}
      <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex items-start space-x-3 text-xs text-slate-600">
        <Info className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <p className="font-bold text-slate-800">{ws.secureIsolationTitle || "Secure Process Isolation"}</p>
          <p className="leading-relaxed">
            {pdfT.privacyNote || ws.secureIsolationDesc || "All HTML rendering operations, CSS injections, style snap routines, and PDF compilation take place directly in your local browser sandbox context. None of your code contents or file variables are uploaded to external network storage."}
          </p>
        </div>
      </div>

    </div>
  );
}
