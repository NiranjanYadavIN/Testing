import React, { useState, useEffect, useMemo, useRef } from "react";
import QRCode from "qrcode";
import { 
  QrCode as QrIcon, 
  Wifi, 
  Lock, 
  Unlock, 
  Eye, 
  EyeOff, 
  Copy, 
  Check, 
  Download, 
  Printer, 
  RotateCcw, 
  Sliders, 
  CheckCircle,
  HelpCircle,
  Palette,
  Info,
  ChevronDown
} from "lucide-react";
import { useI18n } from "../i18n/context";
import { getExtraToolTranslations } from "../i18n/extra-tool-translations";

export default function WifiQrGenerator() {
  const { batch7SocialText: t, lang } = useI18n();
  const et = getExtraToolTranslations(lang);
  const [ssid, setSsid] = useState("");
  const [password, setPassword] = useState("");
  const [security, setSecurity] = useState("WPA"); // "WPA" | "WEP" | "nopass"
  const [hidden, setHidden] = useState(false);
  
  // Customization states
  const [fgColor, setFgColor] = useState("#0f172a"); // slate-900
  const [bgColor, setBgColor] = useState("#ffffff");
  const [errorCorrection, setErrorCorrection] = useState("M"); // L, M, Q, H
  const [qrCodeSize, setQrCodeSize] = useState(350);
  const [isStylingExpanded, setIsStylingExpanded] = useState(false);
  
  const [showPassword, setShowPassword] = useState(false);
  const [copied, setCopied] = useState(false);
  const [mecardString, setMecardString] = useState("");
  const [qrDataUrl, setQrDataUrl] = useState("");
  const [qrSvgString, setQrSvgString] = useState("");

  const printAreaRef = useRef<HTMLDivElement>(null);

  // Escaping rules for MECARD format
  const escapeMecardValue = (val: string) => {
    return val
      .replace(/\\/g, "\\\\")
      .replace(/;/g, "\\;")
      .replace(/:/g, "\\:")
      .replace(/,/g, "\\,");
  };

  // Generate WiFi connection string and QR Codes
  useEffect(() => {
    const escapedSsid = escapeMecardValue(ssid);
    const escapedPassword = escapeMecardValue(password);
    
    let wifiString = `WIFI:S:${escapedSsid};`;
    if (security !== "nopass") {
      wifiString += `T:${security};P:${escapedPassword};`;
    } else {
      wifiString += `T:nopass;`;
    }
    if (hidden) {
      wifiString += `H:true;`;
    }
    wifiString += `;`; // terminate with double semicolon

    setMecardString(wifiString);

    if (!ssid) {
      setQrDataUrl("");
      setQrSvgString("");
      return;
    }

    // PNG Data URL generation
    const options: QRCode.QRCodeToDataURLOptions = {
      errorCorrectionLevel: errorCorrection as QRCode.QRCodeErrorCorrectionLevel,
      margin: 1,
      width: qrCodeSize,
      color: {
        dark: fgColor,
        light: bgColor,
      },
    };

    QRCode.toDataURL(wifiString, options)
      .then((url) => {
        setQrDataUrl(url);
      })
      .catch((err) => {
        console.error("PNG Generation failed:", err);
      });

    // SVG String generation for lossless download
    QRCode.toString(wifiString, {
      ...options,
      type: "svg",
    })
      .then((svg) => {
        setQrSvgString(svg);
      })
      .catch((err) => {
        console.error("SVG Generation failed:", err);
      });
  }, [ssid, password, security, hidden, fgColor, bgColor, errorCorrection, qrCodeSize]);

  // Copy string to clipboard
  const handleCopyString = () => {
    if (!mecardString) return;
    navigator.clipboard.writeText(mecardString).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  // Trigger downloads
  const downloadPng = () => {
    if (!qrDataUrl) return;
    const link = document.createElement("a");
    link.href = qrDataUrl;
    link.download = `wifi-qr-${ssid || "network"}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const downloadSvg = () => {
    if (!qrSvgString) return;
    const blob = new Blob([qrSvgString], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `wifi-qr-${ssid || "network"}.svg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // Local printer function using the browser's native print framework
  const handlePrint = () => {
    window.print();
  };

  const resetAll = () => {
    setSsid("");
    setPassword("");
    setSecurity("WPA");
    setHidden(false);
    setFgColor("#0f172a");
    setBgColor("#ffffff");
    setErrorCorrection("M");
    setQrCodeSize(350);
  };

  return (
    <div className="space-y-8" id="wifi-qr-generator-root">
      
      {/* Printable Area - Rendered only during window.print() */}
      <div 
        ref={printAreaRef}
        className="hidden print:flex print:flex-col print:items-center print:justify-center print:bg-white print:h-screen print:w-screen print:p-8 text-black"
        id="wifi-print-card"
      >
        <div className="border-4 border-slate-900 rounded-3xl p-10 max-w-md text-center bg-white shadow-2xl flex flex-col items-center">
          <div className="flex items-center justify-center space-x-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-slate-950 flex items-center justify-center">
              <Wifi className="w-6 h-6 text-white" />
            </div>
            <span className="font-extrabold text-2xl tracking-tight text-slate-900">
              {t.wifiPrintSign || "WiFi Access Card"}
            </span>
          </div>
          
          {qrDataUrl ? (
            <img 
              src={qrDataUrl} 
              alt="WiFi QR Code" 
              className="w-64 h-64 mx-auto mb-8 border border-slate-100 p-2 rounded-xl"
            />
          ) : (
            <div className="w-64 h-64 mx-auto mb-8 border-2 border-dashed border-slate-300 rounded-xl flex items-center justify-center">
              <span className="text-sm text-slate-400">{t.preview || "QR Code Preview"}</span>
            </div>
          )}

          <h2 className="text-xl font-bold mb-2">{t.wifiTitle || "Connect to WiFi"}</h2>
          <p className="text-slate-600 text-sm mb-4">{t.wifiDesc || "Scan this code with your phone's camera to join instantly"}</p>
          
          <div className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 text-left space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-slate-500 font-medium">{t.wifiSsid || "SSID (Network)"}:</span>
              <span className="font-bold text-slate-900">{ssid || (et.notSet || "Not Set")}</span>
            </div>
            {security !== "nopass" && (
              <div className="flex justify-between text-sm">
                <span className="text-slate-500 font-medium">{t.wifiPassword || "Password"}:</span>
                <span className="font-mono font-bold text-slate-900">{password || "••••••••"}</span>
              </div>
            )}
            <div className="flex justify-between text-sm">
              <span className="text-slate-500 font-medium">{t.wifiSecurity || "Security Type"}:</span>
              <span className="font-medium text-slate-800">{security}</span>
            </div>
          </div>

          <div className="mt-8 text-[10px] text-slate-400 font-mono">
            Generated via RevaTools Kit • revatoolskit.com
          </div>
        </div>
      </div>

      {/* Screen layout (Hidden during printing) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 print:hidden" id="main-wifi-workspace">
        
        {/* Input parameters panel */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-md p-6 space-y-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h3 className="text-lg font-bold font-display text-slate-800 flex items-center space-x-2">
                <Wifi className="w-5 h-5 text-amber-500" />
                <span>{t.wifiTitle || "WiFi Network Configuration"}</span>
              </h3>
              <button
                onClick={resetAll}
                className="text-xs text-slate-500 hover:text-slate-800 flex items-center space-x-1 hover:underline transition-all cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{t.reset || "Reset All"}</span>
              </button>
            </div>

            {/* SSID and Password Fields */}
            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-600 uppercase tracking-wider flex items-center space-x-1">
                  <span>{t.wifiSsid || "Network Name (SSID)"}</span>
                  <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={ssid}
                  onChange={(e) => setSsid(e.target.value)}
                  placeholder={t.wifiSsidPlaceholder || "e.g. Home_Network_5G"}
                  className="w-full h-11 px-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500/10 focus:border-amber-500 outline-none text-slate-800 font-medium transition-all text-sm"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Security Type */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                    {t.wifiSecurity || "Security Type"}
                  </label>
                  <select
                    value={security}
                    onChange={(e) => {
                      setSecurity(e.target.value);
                      if (e.target.value === "nopass") {
                        setPassword("");
                      }
                    }}
                    className="w-full h-11 px-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500/10 focus:border-amber-500 outline-none text-slate-700 text-sm font-medium transition-all cursor-pointer"
                  >
                    <option value="WPA">{t.wifiSecWpa || "WPA/WPA2/WPA3 (Recommended)"}</option>
                    <option value="WEP">{t.wifiSecWep || "WEP (Legacy)"}</option>
                    <option value="nopass">{t.wifiSecNone || "None (Unsecured Open Network)"}</option>
                  </select>
                </div>

                {/* Password field - Disabled if security is nopass */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                    {t.wifiPassword || "Network Password"} {security !== "nopass" && <span className="text-red-500">*</span>}
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder={security === "nopass" ? (t.wifiSecNone || "Open Network (No password)") : (t.wifiPasswordPlaceholder || "WiFi network password")}
                      disabled={security === "nopass"}
                      className="w-full h-11 pl-4 pr-11 bg-slate-50 border border-slate-200 disabled:border-slate-100 disabled:text-slate-400 rounded-xl focus:ring-2 focus:ring-amber-500/10 focus:border-amber-500 outline-none text-slate-800 font-mono text-sm transition-all"
                      required={security !== "nopass"}
                    />
                    {security !== "nopass" && (
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
                        title={showPassword ? (t.close || "Hide password") : (t.wifiShowPassword || "Show password")}
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Hidden network checkbox */}
              <div className="flex items-center space-x-2 pt-2">
                <input
                  type="checkbox"
                  id="hidden-ssid"
                  checked={hidden}
                  onChange={(e) => setHidden(e.target.checked)}
                  className="w-4.5 h-4.5 text-amber-500 bg-slate-50 border-slate-200 rounded focus:ring-amber-500/10 focus:ring-2 cursor-pointer"
                />
                <label 
                  htmlFor="hidden-ssid"
                  className="text-sm font-medium text-slate-600 select-none cursor-pointer"
                >
                  {t.wifiHidden || "My network name (SSID) is hidden on the router"}
                </label>
              </div>
            </div>
          </div>

          {/* Customization Styling Panel */}
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-md p-6">
            <button
              type="button"
              onClick={() => setIsStylingExpanded(!isStylingExpanded)}
              className="w-full flex items-center justify-between text-left focus:outline-none cursor-pointer"
            >
              <h3 className="text-lg font-bold font-display text-slate-800 flex items-center space-x-2">
                <Sliders className="w-5 h-5 text-amber-500" />
                <span>{et.qrCodeStyling || "QR Code Styling & Correction"}</span>
              </h3>
              <div className="flex items-center space-x-1.5 text-xs font-semibold text-amber-600 bg-amber-50 px-2.5 py-1 rounded-lg hover:bg-amber-100 transition-colors">
                <span>{isStylingExpanded ? (t.close || "Hide Settings") : (t.settings || "Customize / Style")}</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isStylingExpanded ? 'rotate-180' : ''}`} />
              </div>
            </button>

            {isStylingExpanded && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-slate-100 mt-4">
                {/* Foreground Color Picker */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                    {et.qrFgColor || "Foreground Color (Pattern)"}
                  </label>
                  <div className="flex items-center space-x-3">
                    <input
                      type="color"
                      value={fgColor}
                      onChange={(e) => setFgColor(e.target.value)}
                      className="w-12 h-11 p-1 bg-slate-50 border border-slate-200 rounded-xl cursor-pointer"
                    />
                    <input
                      type="text"
                      value={fgColor}
                      onChange={(e) => setFgColor(e.target.value)}
                      className="w-full h-11 px-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-mono text-slate-700 focus:ring-2 focus:ring-amber-500/10 focus:border-amber-500 outline-none uppercase"
                    />
                  </div>
                </div>

                {/* Background Color Picker */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                    {et.qrBgColor || "Background Color"}
                  </label>
                  <div className="flex items-center space-x-3">
                    <input
                      type="color"
                      value={bgColor}
                      onChange={(e) => setBgColor(e.target.value)}
                      className="w-12 h-11 p-1 bg-slate-50 border border-slate-200 rounded-xl cursor-pointer"
                    />
                    <input
                      type="text"
                      value={bgColor}
                      onChange={(e) => setBgColor(e.target.value)}
                      className="w-full h-11 px-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-mono text-slate-700 focus:ring-2 focus:ring-amber-500/10 focus:border-amber-500 outline-none uppercase"
                    />
                  </div>
                </div>

                {/* Error Correction Level */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                    {et.qrEccLevel || "Error Correction Level"}
                  </label>
                  <select
                    value={errorCorrection}
                    onChange={(e) => setErrorCorrection(e.target.value)}
                    className="w-full h-11 px-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500/10 focus:border-amber-500 outline-none text-slate-700 text-sm font-medium transition-all cursor-pointer"
                  >
                    <option value="L">{et.qrEccLow || "Low (7% recovery - fast scan)"}</option>
                    <option value="M">{et.qrEccMed || "Medium (15% recovery - balanced)"}</option>
                    <option value="Q">{et.qrEccQ || "Quartile (25% recovery - high fidelity)"}</option>
                    <option value="H">{et.qrEccHigh || "High (30% recovery - print ready/damaged scan)"}</option>
                  </select>
                  <p className="text-[11px] text-slate-400 leading-normal">
                    {et.qrEccHelp || "Higher levels add redundant structural matrices to ensure scanning reliability when the code is partially covered or printed on textured surfaces."}
                  </p>
                </div>

                {/* Size Slider */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                      {et.qrExportRes || "Export Image Resolution"}
                    </label>
                    <span className="text-xs font-mono font-bold text-slate-500">{qrCodeSize}x{qrCodeSize} px</span>
                  </div>
                  <div className="pt-2">
                    <input
                      type="range"
                      min="200"
                      max="600"
                      step="50"
                      value={qrCodeSize}
                      onChange={(e) => setQrCodeSize(Number(e.target.value))}
                      className="w-full accent-amber-500 bg-slate-100 rounded-lg cursor-pointer h-1.5"
                    />
                  </div>
                  <p className="text-[11px] text-slate-400 leading-normal">
                    {et.qrResHelp || "Adjust standard image viewport bounds before firing vector raster exports or file download action handlers."}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Real-time Dynamic QR Code Preview Panel */}
        <div className="lg:col-span-5">
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-md p-6 flex flex-col items-center sticky top-24">
            <h4 className="text-sm font-bold text-slate-700 uppercase tracking-wider mb-6 flex items-center space-x-2 w-full justify-center">
              <QrIcon className="w-4 h-4 text-amber-500" />
              <span>{t.preview || "Real-time Secure Sandbox"}</span>
            </h4>

            {/* QR Card Container */}
            <div className="relative border border-slate-100 rounded-2xl p-6 bg-slate-50/50 flex flex-col items-center shadow-inner mb-6 w-full max-w-[320px]">
              {ssid ? (
                <>
                  <div className="flex items-center space-x-1.5 mb-3 bg-slate-900 text-white px-3 py-1 rounded-full text-[10px] font-bold font-mono shadow-sm">
                    <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping"></div>
                    <span>{et.qrLiveGenerated || "LIVE GENERATED"}</span>
                  </div>
                  {qrDataUrl ? (
                    <img
                      src={qrDataUrl}
                      alt="WiFi Network QR Code"
                      className="w-48 h-48 rounded-xl border border-white shadow-md bg-white p-2"
                    />
                  ) : (
                    <div className="w-48 h-48 rounded-xl border border-slate-200 bg-white flex items-center justify-center animate-pulse">
                      <QrIcon className="w-10 h-10 text-slate-200 animate-spin" />
                    </div>
                  )}
                  <div className="mt-4 text-center">
                    <span className="text-xs text-slate-400 font-medium block">{et.wifiNetworkSsid || "NETWORK SSID"}</span>
                    <span className="text-sm font-bold text-slate-800 tracking-wide block truncate max-w-[200px]">{ssid}</span>
                  </div>
                </>
              ) : (
                <div className="flex flex-col items-center justify-center py-16 text-center space-y-3">
                  <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center">
                    <Wifi className="w-8 h-8 text-slate-300" />
                  </div>
                  <div>
                    <h5 className="text-sm font-bold text-slate-600">{et.wifiWaitingSsid || "Waiting for SSID"}</h5>
                    <p className="text-xs text-slate-400 max-w-[200px] mt-1">
                      {et.wifiWaitingSsidDesc || "Provide your WiFi network name (SSID) on the left to initialize the QR code."}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Actions list */}
            <div className="w-full space-y-3">
              <button
                onClick={downloadPng}
                disabled={!ssid}
                className="w-full h-11 flex items-center justify-center space-x-2 bg-slate-900 hover:bg-slate-800 disabled:bg-slate-100 disabled:text-slate-400 text-white font-medium text-sm rounded-xl transition-all cursor-pointer shadow-sm shadow-slate-900/10"
              >
                <Download className="w-4 h-4" />
                <span>{t.downloadPng || "Download PNG Image"}</span>
              </button>

              <button
                onClick={downloadSvg}
                disabled={!ssid}
                className="w-full h-11 flex items-center justify-center space-x-2 bg-white border border-slate-200 hover:border-slate-300 disabled:border-slate-100 disabled:text-slate-300 text-slate-700 font-medium text-sm rounded-xl transition-all cursor-pointer shadow-sm"
              >
                <Download className="w-4 h-4" />
                <span>{t.downloadSvg || "Download Vector (SVG)"}</span>
              </button>

              <button
                onClick={handlePrint}
                disabled={!ssid}
                className="w-full h-11 flex items-center justify-center space-x-2 bg-amber-500 hover:bg-amber-600 disabled:bg-slate-100 disabled:text-slate-400 text-white font-bold text-sm rounded-xl transition-all cursor-pointer shadow-md"
              >
                <Printer className="w-4 h-4" />
                <span>{t.wifiPrintSign || "Print WiFi Access Card"}</span>
              </button>
            </div>

            {/* Advanced connection string copy */}
            {ssid && mecardString && (
              <div className="w-full border-t border-slate-100 mt-6 pt-4">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-2 text-center">
                  {t.wifiCopyString || "MECARD Connection String"}
                </label>
                <div className="flex items-center bg-slate-50 border border-slate-200 rounded-lg p-2 font-mono text-[11px] text-slate-600">
                  <span className="truncate flex-grow pr-2 select-all">{mecardString}</span>
                  <button
                    onClick={handleCopyString}
                    className="text-slate-400 hover:text-slate-700 focus:outline-none flex-shrink-0 cursor-pointer"
                    title={t.copy || "Copy string"}
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
