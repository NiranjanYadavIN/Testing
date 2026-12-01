import React, { useState, useEffect, useRef } from "react";
import QRCode from "qrcode";
import { 
  QrCode as QrIcon, 
  User, 
  Briefcase, 
  Phone, 
  Mail, 
  Globe, 
  MapPin, 
  Sliders, 
  Download, 
  Printer, 
  RotateCcw, 
  Check, 
  Copy, 
  ChevronDown,
  Building,
  Contact
} from "lucide-react";
import { useI18n } from "../i18n/context";
import { getExtraToolTranslations } from "../i18n/extra-tool-translations";

export default function VcardQrGenerator() {
  const { batch7SocialText: t, lang } = useI18n();
  const et = getExtraToolTranslations(lang);
  // Personal Info States
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [company, setCompany] = useState("");
  const [title, setTitle] = useState("");

  // Contact Details States
  const [mobile, setMobile] = useState("");
  const [workPhone, setWorkPhone] = useState("");
  const [email, setEmail] = useState("");

  // Location / Web States
  const [website, setWebsite] = useState("");
  const [street, setStreet] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [zip, setZip] = useState("");
  const [country, setCountry] = useState("");

  // Styling and correction states
  const [fgColor, setFgColor] = useState("#0f172a"); // slate-900
  const [bgColor, setBgColor] = useState("#ffffff");
  const [errorCorrection, setErrorCorrection] = useState("M"); // L, M, Q, H
  const [qrCodeSize, setQrCodeSize] = useState(350);
  const [isStylingExpanded, setIsStylingExpanded] = useState(false);

  // Utility states
  const [copied, setCopied] = useState(false);
  const [vcardString, setVcardString] = useState("");
  const [qrDataUrl, setQrDataUrl] = useState("");
  const [qrSvgString, setQrSvgString] = useState("");

  const printAreaRef = useRef<HTMLDivElement>(null);

  // Dynamically generate vCard string and QR codes on input modifications
  useEffect(() => {
    // Check if at least some minimum content is provided to prevent generating empty files
    if (!firstName && !lastName && !company && !title && !mobile && !workPhone && !email && !website && !street && !city) {
      setVcardString("");
      setQrDataUrl("");
      setQrSvgString("");
      return;
    }

    let vcf = `BEGIN:VCARD\nVERSION:3.0\n`;
    
    if (lastName || firstName) {
      vcf += `N:${lastName || ""};${firstName || ""};;;\n`;
      vcf += `FN:${firstName || ""} ${lastName || ""}`.trim() + `\n`;
    } else {
      vcf += `FN:Contact Card\n`;
    }

    if (company) {
      vcf += `ORG:${company}\n`;
    }
    if (title) {
      vcf += `TITLE:${title}\n`;
    }
    if (mobile) {
      vcf += `TEL;TYPE=CELL:${mobile}\n`;
    }
    if (workPhone) {
      vcf += `TEL;TYPE=WORK,VOICE:${workPhone}\n`;
    }
    if (email) {
      vcf += `EMAIL;TYPE=PREF,INTERNET:${email}\n`;
    }
    if (website) {
      vcf += `URL:${website}\n`;
    }
    if (street || city || state || zip || country) {
      vcf += `ADR;TYPE=WORK:;;${street || ""};${city || ""};${state || ""};${zip || ""};${country || ""}\n`;
    }
    
    vcf += `END:VCARD`;
    setVcardString(vcf);

    const options: QRCode.QRCodeToDataURLOptions = {
      errorCorrectionLevel: errorCorrection as QRCode.QRCodeErrorCorrectionLevel,
      margin: 1,
      width: qrCodeSize,
      color: {
        dark: fgColor,
        light: bgColor,
      },
    };

    // Render PNG Data URL
    QRCode.toDataURL(vcf, options)
      .then((url) => {
        setQrDataUrl(url);
      })
      .catch((err) => {
        console.error("vCard PNG QR Code drawing failed:", err);
      });

    // Render SVG Lossless Code
    QRCode.toString(vcf, {
      ...options,
      type: "svg",
    })
      .then((svg) => {
        setQrSvgString(svg);
      })
      .catch((err) => {
        console.error("vCard SVG QR Code rendering failed:", err);
      });

  }, [
    firstName, lastName, company, title, mobile, workPhone, email, website, 
    street, city, state, zip, country, fgColor, bgColor, errorCorrection, qrCodeSize
  ]);

  const handleCopyVcardString = () => {
    if (!vcardString) return;
    navigator.clipboard.writeText(vcardString).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const downloadPng = () => {
    if (!qrDataUrl) return;
    const nameSlug = `${firstName || ""}-${lastName || ""}`.trim() || "contact";
    const link = document.createElement("a");
    link.href = qrDataUrl;
    link.download = `vcard-qr-${nameSlug}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const downloadSvg = () => {
    if (!qrSvgString) return;
    const nameSlug = `${firstName || ""}-${lastName || ""}`.trim() || "contact";
    const blob = new Blob([qrSvgString], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `vcard-qr-${nameSlug}.svg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handlePrint = () => {
    window.print();
  };

  const resetAll = () => {
    setFirstName("");
    setLastName("");
    setCompany("");
    setTitle("");
    setMobile("");
    setWorkPhone("");
    setEmail("");
    setWebsite("");
    setStreet("");
    setCity("");
    setState("");
    setZip("");
    setCountry("");
    setFgColor("#0f172a");
    setBgColor("#ffffff");
    setErrorCorrection("M");
    setQrCodeSize(350);
  };

  const hasAnyData = firstName || lastName || company || title || mobile || email || website;

  return (
    <div className="space-y-8" id="vcard-qr-generator-root">
      
      {/* Printable Area - Rendered purely during browser native print flows */}
      <div 
        ref={printAreaRef}
        className="hidden print:flex print:flex-col print:items-center print:justify-center print:bg-white print:h-screen print:w-screen print:p-8 text-black"
        id="vcard-print-card"
      >
        <div className="border-4 border-slate-900 rounded-3xl p-10 max-w-md text-center bg-white shadow-2xl flex flex-col items-center w-[400px]">
          <div className="flex items-center justify-center space-x-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-slate-950 flex items-center justify-center">
              <Contact className="w-6 h-6 text-white" />
            </div>
            <span className="font-extrabold text-2xl tracking-tight text-slate-900">
              {t.vcardTitle || "vCard Contact Card"}
            </span>
          </div>

          {qrDataUrl ? (
            <img 
              src={qrDataUrl} 
              alt="vCard QR Code" 
              className="w-64 h-64 mx-auto mb-8 border border-slate-100 p-2 rounded-xl"
            />
          ) : (
            <div className="w-64 h-64 mx-auto mb-8 border-2 border-dashed border-slate-300 rounded-xl flex items-center justify-center">
              <span className="text-sm text-slate-400">{t.preview || "QR Code Preview"}</span>
            </div>
          )}

          <h2 className="text-2xl font-black text-slate-950 mb-1">
            {firstName || lastName ? `${firstName} ${lastName}`.trim() : (et.vcardYourName || "Your Name")}
          </h2>
          
          {title && <p className="text-amber-600 font-bold text-sm uppercase tracking-wider mb-1">{title}</p>}
          {company && <p className="text-slate-600 text-sm font-medium mb-4">{company}</p>}

          <p className="text-slate-500 text-xs mb-6 px-4">
            {et.vcardScanInstructions || "Scan this code with your smartphone camera to save my complete contact card directly."}
          </p>

          <div className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 text-left space-y-2">
            {mobile && (
              <div className="flex justify-between text-xs">
                <span className="text-slate-500 font-medium">{t.vcardMobile || "Mobile"}:</span>
                <span className="font-bold text-slate-900">{mobile}</span>
              </div>
            )}
            {email && (
              <div className="flex justify-between text-xs">
                <span className="text-slate-500 font-medium">{t.vcardEmail || "Email"}:</span>
                <span className="font-mono text-slate-900">{email}</span>
              </div>
            )}
            {website && (
              <div className="flex justify-between text-xs">
                <span className="text-slate-500 font-medium">{t.vcardWebsite || "Website"}:</span>
                <span className="text-slate-800">{website}</span>
              </div>
            )}
          </div>

          <div className="mt-8 text-[10px] text-slate-400 font-mono">
            Generated via RevaTools Kit • revatoolskit.com
          </div>
        </div>
      </div>

      {/* Screen layout (Hidden during printing) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 print:hidden" id="main-vcard-workspace">
        
        {/* Input Parameters Panel */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-md p-6 space-y-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h3 className="text-lg font-bold font-display text-slate-800 flex items-center space-x-2">
                <User className="w-5 h-5 text-amber-500" />
                <span>{t.vcardSectionPersonal || "Personal Information"}</span>
              </h3>
              <button
                onClick={resetAll}
                className="text-xs text-slate-500 hover:text-slate-800 flex items-center space-x-1 hover:underline transition-all cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{t.reset || "Reset All"}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                  {t.vcardFirstName || "First Name"} <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder="e.g. Rahul"
                  className="w-full h-11 px-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500/10 focus:border-amber-500 outline-none text-slate-800 font-medium transition-all text-sm"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                  {t.vcardLastName || "Last Name"}
                </label>
                <input
                  type="text"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  placeholder="e.g. Sharma"
                  className="w-full h-11 px-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500/10 focus:border-amber-500 outline-none text-slate-800 font-medium transition-all text-sm"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                  {t.vcardCompany || "Company / Organization"}
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
                    <Building className="w-4 h-4" />
                  </span>
                  <input
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="e.g. Acme Corporation"
                    className="w-full h-11 pl-10 pr-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500/10 focus:border-amber-500 outline-none text-slate-800 font-medium transition-all text-sm"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                  {t.vcardJobTitle || "Job Title"}
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
                    <Briefcase className="w-4 h-4" />
                  </span>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. Senior Software Architect"
                    className="w-full h-11 pl-10 pr-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500/10 focus:border-amber-500 outline-none text-slate-800 font-medium transition-all text-sm"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Contact Details Panel */}
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-md p-6 space-y-6">
            <h3 className="text-lg font-bold font-display text-slate-800 flex items-center space-x-2 border-b border-slate-100 pb-4">
              <Phone className="w-5 h-5 text-amber-500" />
              <span>{t.vcardSectionContact || "Contact Coordinates"}</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                  {t.vcardMobile || "Mobile Phone Number"} <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  placeholder="e.g. +91 98765 43210"
                  className="w-full h-11 px-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500/10 focus:border-amber-500 outline-none text-slate-800 font-mono text-sm transition-all"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                  {t.vcardWorkPhone || "Work / Office Phone"}
                </label>
                <input
                  type="tel"
                  value={workPhone}
                  onChange={(e) => setWorkPhone(e.target.value)}
                  placeholder="e.g. +1 (555) 019-2834"
                  className="w-full h-11 px-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500/10 focus:border-amber-500 outline-none text-slate-800 font-mono text-sm transition-all"
                />
              </div>

              <div className="sm:col-span-2 space-y-1.5">
                <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                  {t.vcardEmail || "Email Address"}
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
                    <Mail className="w-4 h-4" />
                  </span>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. rahul@example.com"
                    className="w-full h-11 pl-10 pr-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500/10 focus:border-amber-500 outline-none text-slate-800 font-mono text-sm transition-all"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Web and Address Details */}
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-md p-6 space-y-6">
            <h3 className="text-lg font-bold font-display text-slate-800 flex items-center space-x-2 border-b border-slate-100 pb-4">
              <Globe className="w-5 h-5 text-amber-500" />
              <span>{t.vcardSectionLocation || "Online Presence & Address"}</span>
            </h3>

            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                  {t.vcardWebsite || "Website URL"}
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
                    <Globe className="w-4 h-4" />
                  </span>
                  <input
                    type="url"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                    placeholder="e.g. https://www.mywebsite.com"
                    className="w-full h-11 pl-10 pr-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500/10 focus:border-amber-500 outline-none text-slate-800 text-sm transition-all"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                  {t.vcardStreet || "Street Address"}
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-11/12 -translate-y-1/2 text-slate-400">
                    <MapPin className="w-4 h-4 mt-3" />
                  </span>
                  <input
                    type="text"
                    value={street}
                    onChange={(e) => setStreet(e.target.value)}
                    placeholder="e.g. Suite 400, 100 Main Street"
                    className="w-full h-11 pl-10 pr-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500/10 focus:border-amber-500 outline-none text-slate-800 text-sm transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="space-y-1.5 col-span-2 md:col-span-2">
                  <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                    {t.vcardCity || "City"}
                  </label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="e.g. Bengaluru"
                    className="w-full h-11 px-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500/10 focus:border-amber-500 outline-none text-slate-800 text-sm transition-all"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                    {t.vcardState || "State"}
                  </label>
                  <input
                    type="text"
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    placeholder="e.g. Karnataka"
                    className="w-full h-11 px-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500/10 focus:border-amber-500 outline-none text-slate-800 text-sm transition-all"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                    {t.vcardZip || "ZIP Code"}
                  </label>
                  <input
                    type="text"
                    value={zip}
                    onChange={(e) => setZip(e.target.value)}
                    placeholder="e.g. 560001"
                    className="w-full h-11 px-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500/10 focus:border-amber-500 outline-none text-slate-800 text-sm transition-all"
                  />
                </div>

                <div className="col-span-2 md:col-span-4 space-y-1.5">
                  <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                    {t.vcardCountry || "Country"}
                  </label>
                  <input
                    type="text"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    placeholder="e.g. India"
                    className="w-full h-11 px-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500/10 focus:border-amber-500 outline-none text-slate-800 text-sm transition-all"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Customization Styling Accordion Panel (COLLAPSED by default) */}
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-md p-6">
            <button
              type="button"
              onClick={() => setIsStylingExpanded(!isStylingExpanded)}
              className="w-full flex items-center justify-between text-left focus:outline-none cursor-pointer"
            >
              <h3 className="text-lg font-bold font-display text-slate-800 flex items-center space-x-2">
                <Sliders className="w-5 h-5 text-amber-500" />
                <span>{t.vcardQrStyling || "QR Code Styling & Correction"}</span>
              </h3>
              <div className="flex items-center space-x-1.5 text-xs font-semibold text-amber-600 bg-amber-50 px-2.5 py-1 rounded-lg hover:bg-amber-100 transition-colors">
                <span>{isStylingExpanded ? (t.close || "Hide Settings") : (t.settings || "Customize / Style")}</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isStylingExpanded ? 'rotate-180' : ''}`} />
              </div>
            </button>

            {isStylingExpanded && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-slate-100 mt-4">
                {/* Foreground Color */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                    {t.vcardFgColor || "Foreground Color (Pattern)"}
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

                {/* Background Color */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                    {t.vcardBgColor || "Background Color"}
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
                    {t.vcardCorrection || "Error Correction Level"}
                  </label>
                  <select
                    value={errorCorrection}
                    onChange={(e) => setErrorCorrection(e.target.value)}
                    className="w-full h-11 px-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500/10 focus:border-amber-500 outline-none text-slate-700 text-sm font-medium transition-all"
                  >
                    <option value="L">{et.qrEccLow || "Low (7% recovery - best for small sizes)"}</option>
                    <option value="M">{et.qrEccMed || "Medium (15% recovery - balanced)"}</option>
                    <option value="Q">{et.qrEccQ || "Quartile (25% recovery - high fidelity)"}</option>
                    <option value="H">{et.qrEccHigh || "High (30% recovery - highly recommended for print)"}</option>
                  </select>
                  <p className="text-[11px] text-slate-400 leading-normal">
                    {et.qrEccHelp || "Higher levels add redundant elements to the pattern. This lets phones scan the printed QR card safely even if it's partly scratched or bent."}
                  </p>
                </div>

                {/* Resolution size slider */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                      {t.vcardSize || "Export Resolution"}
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
                    {et.qrResHelp || "Adjust standard resolution bounds prior to drawing exports or trigger downloads."}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Real-time Digital Contact Badge & Dynamic QR Code */}
        <div className="lg:col-span-5">
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-md p-6 flex flex-col items-center sticky top-24">
            <h4 className="text-sm font-bold text-slate-700 uppercase tracking-wider mb-6 flex items-center space-x-2 w-full justify-center">
              <QrIcon className="w-4 h-4 text-amber-500" />
              <span>{t.preview || "Digital Business Card Preview"}</span>
            </h4>

            {/* Virtual Business Card Layout */}
            <div className="relative border border-slate-100 rounded-2xl p-6 bg-slate-50/50 flex flex-col items-center shadow-inner mb-6 w-full max-w-[320px]">
              {hasAnyData ? (
                <>
                  <div className="flex items-center space-x-1.5 mb-4 bg-slate-900 text-white px-3 py-1 rounded-full text-[10px] font-bold font-mono shadow-sm">
                    <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping"></div>
                    <span>{et.qrLiveGenerated || "LIVE GENERATED"}</span>
                  </div>

                  {qrDataUrl ? (
                    <img
                      src={qrDataUrl}
                      alt="vCard QR Code"
                      className="w-48 h-48 rounded-xl border border-white shadow-md bg-white p-2 mb-4"
                    />
                  ) : (
                    <div className="w-48 h-48 rounded-xl border border-slate-200 bg-white flex items-center justify-center animate-pulse mb-4">
                      <QrIcon className="w-10 h-10 text-slate-200 animate-spin" />
                    </div>
                  )}

                  <div className="text-center w-full">
                    <h5 className="text-base font-extrabold text-slate-800 tracking-tight truncate px-2">
                      {firstName || lastName ? `${firstName} ${lastName}`.trim() : (et.vcardNameNotSpecified || "Name Not Specified")}
                    </h5>
                    {title && <p className="text-xs text-amber-600 font-bold uppercase tracking-wider mt-0.5 truncate">{title}</p>}
                    {company && <p className="text-xs text-slate-500 font-medium truncate mt-0.5">{company}</p>}
                    
                    {mobile && (
                      <span className="inline-block mt-3 px-2.5 py-1 bg-slate-100 rounded-full text-[11px] font-mono font-bold text-slate-600">
                        {mobile}
                      </span>
                    )}
                  </div>
                </>
              ) : (
                <div className="flex flex-col items-center justify-center py-16 text-center space-y-3">
                  <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center">
                    <Contact className="w-8 h-8 text-slate-300" />
                  </div>
                  <div>
                    <h5 className="text-sm font-bold text-slate-600">{et.vcardVirtualCard || "Live Virtual Card"}</h5>
                    <p className="text-xs text-slate-400 max-w-[200px] mt-1">
                      {et.vcardVirtualCardDesc || "Enter your name and phone details on the left to view your virtual QR card in real-time."}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Downloader Operations */}
            <div className="w-full space-y-3">
              <button
                onClick={downloadPng}
                disabled={!hasAnyData}
                className="w-full h-11 flex items-center justify-center space-x-2 bg-slate-900 hover:bg-slate-800 disabled:bg-slate-100 disabled:text-slate-400 text-white font-medium text-sm rounded-xl transition-all cursor-pointer shadow-sm shadow-slate-900/10"
              >
                <Download className="w-4 h-4" />
                <span>{t.downloadPng || "Download PNG Image"}</span>
              </button>

              <button
                onClick={downloadSvg}
                disabled={!hasAnyData}
                className="w-full h-11 flex items-center justify-center space-x-2 bg-white border border-slate-200 hover:border-slate-300 disabled:border-slate-100 disabled:text-slate-300 text-slate-700 font-medium text-sm rounded-xl transition-all cursor-pointer shadow-sm"
              >
                <Download className="w-4 h-4" />
                <span>{t.downloadSvg || "Download Vector (SVG)"}</span>
              </button>

              <button
                onClick={handlePrint}
                disabled={!hasAnyData}
                className="w-full h-11 flex items-center justify-center space-x-2 bg-amber-500 hover:bg-amber-600 disabled:bg-slate-100 disabled:text-slate-400 text-white font-bold text-sm rounded-xl transition-all cursor-pointer shadow-md"
              >
                <Printer className="w-4 h-4" />
                <span>{t.vcardPrintCard || "Print Contact Badge"}</span>
              </button>
            </div>

            {/* vCard format direct copy */}
            {hasAnyData && vcardString && (
              <div className="w-full border-t border-slate-100 mt-6 pt-4">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-2 text-center">
                  {t.vcardCopyRaw || "vCard Raw Text Schema (VCF)"}
                </label>
                <div className="flex items-center bg-slate-50 border border-slate-200 rounded-lg p-2 font-mono text-[10px] text-slate-500">
                  <pre className="truncate flex-grow pr-2 select-all overflow-hidden max-h-16 text-left whitespace-pre">
                    {vcardString}
                  </pre>
                  <button
                    onClick={handleCopyVcardString}
                    className="text-slate-400 hover:text-slate-700 focus:outline-none flex-shrink-0 self-start cursor-pointer"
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
