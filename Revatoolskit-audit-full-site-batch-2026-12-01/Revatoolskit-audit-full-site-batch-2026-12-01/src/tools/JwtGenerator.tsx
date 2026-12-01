import { useState, useEffect } from "react";
import { 
  Copy, 
  Check, 
  Lock, 
  RefreshCw,
  AlertCircle,
  FileCode,
  Sparkles,
  CheckCircle,
  Clock,
  Settings
} from "lucide-react";
import { useI18n } from "../i18n";
import { getExtraToolTranslations } from "../i18n/extra-tool-translations";

// Helper to base64url-encode strings
function base64UrlEncode(str: string): string {
  try {
    const bytes = new TextEncoder().encode(str);
    const binString = Array.from(bytes)
      .map((b) => String.fromCharCode(b))
      .join("");
    return btoa(binString)
      .replace(/\+/g, "-")
      .replace(/\//g, "_")
      .replace(/=/g, "");
  } catch {
    return "";
  }
}

// Client-side secure signing with Web Crypto RFC-compliant HSA models
async function signHMAC(
  headerB64: string,
  payloadB64: string,
  secret: string,
  alg: string
): Promise<string> {
  if (!secret.trim()) throw new Error("Enter a signing secret before generating a JWT.");
  
  try {
    const encoder = new TextEncoder();
    const data = encoder.encode(`${headerB64}.${payloadB64}`);
    const keyData = encoder.encode(secret);

    let hashName = "SHA-256";
    if (alg === "HS384") hashName = "SHA-384";
    else if (alg === "HS512") hashName = "SHA-512";

    const key = await window.crypto.subtle.importKey(
      "raw",
      keyData,
      { name: "HMAC", hash: { name: hashName } },
      false,
      ["sign"]
    );

    const signature = await window.crypto.subtle.sign("HMAC", key, data);
    
    const binString = Array.from(new Uint8Array(signature))
      .map((b) => String.fromCharCode(b))
      .join("");
    return btoa(binString)
      .replace(/\+/g, "-")
      .replace(/\//g, "_")
      .replace(/=/g, "");
  } catch {
    throw new Error("Web Crypto HMAC signing is unavailable in this browser context.");
  }
}

export default function JwtGenerator() {
  const { ws, lang } = useI18n();
  const et = getExtraToolTranslations(lang);
  const [algorithm, setAlgorithm] = useState("HS256");
  const [secretKey, setSecretKey] = useState("");
  
  // JSON states in string representations
  const [headerStr, setHeaderStr] = useState("");
  const [payloadStr, setPayloadStr] = useState("");

  const [headerError, setHeaderError] = useState<string | null>(null);
  const [payloadError, setPayloadError] = useState<string | null>(null);
  const [signingError, setSigningError] = useState<string | null>(null);

  // Ready JWT
  const [jwtOutput, setJwtOutput] = useState("");
  const [signing, setSigning] = useState(false);
  const [copied, setCopied] = useState(false);

  // Initialize standard structures
  useEffect(() => {
    const headerSetup = {
      alg: algorithm,
      typ: "JWT"
    };

    const nowEpoch = Math.floor(Date.now() / 1000);
    const expEpoch = nowEpoch + 3600; // 1 hr preset

    const payloadSetup = {
      sub: "user-123",
      name: "Sample User",
      email: "user@example.com",
      roles: ["user"],
      iat: nowEpoch,
      exp: expEpoch,
      iss: "https://auth.revatools.example"
    };

    setHeaderStr(JSON.stringify(headerSetup, null, 2));
    setPayloadStr(JSON.stringify(payloadSetup, null, 2));
  }, []);

  // Update algorithm in Header JSON when selection changes
  const handleAlgChange = (newAlg: string) => {
    setAlgorithm(newAlg);
    try {
      const parsed = JSON.parse(headerStr);
      parsed.alg = newAlg;
      setHeaderStr(JSON.stringify(parsed, null, 2));
    } catch {
      // ignore parsing if header is temporarily malformed
    }
  };

  // Compile a token only when valid JSON and a user-supplied secret are available.
  useEffect(() => {
    let active = true;

    async function compileToken() {
      setHeaderError(null);
      setPayloadError(null);
      setSigningError(null);

      let cleanHeader = "";
      let cleanPayload = "";

      try {
        const parsedHeader = JSON.parse(headerStr);
        if (!parsedHeader || typeof parsedHeader !== "object" || Array.isArray(parsedHeader)) {
          throw new Error("JWT header must be a JSON object.");
        }
        if (parsedHeader.alg !== algorithm || !["HS256", "HS384", "HS512"].includes(parsedHeader.alg)) {
          throw new Error("Header alg must match the selected HMAC signing algorithm.");
        }
        cleanHeader = JSON.stringify(parsedHeader);
      } catch (e: any) {
        setJwtOutput("");
        setSigning(false);
        setHeaderError("Malformed Header JSON: " + e.message);
        return;
      }

      try {
        const parsedPayload = JSON.parse(payloadStr);
        if (!parsedPayload || typeof parsedPayload !== "object" || Array.isArray(parsedPayload)) {
          throw new Error("JWT payload must be a JSON object of claims.");
        }
        cleanPayload = JSON.stringify(parsedPayload);
      } catch (e: any) {
        setJwtOutput("");
        setSigning(false);
        setPayloadError("Malformed Payload JSON: " + e.message);
        return;
      }

      if (!secretKey.trim()) {
        setJwtOutput("");
        setSigning(false);
        setSigningError("Enter a strong, private HMAC secret to generate a signed token.");
        return;
      }

      setSigning(true);
      const hB64 = base64UrlEncode(cleanHeader);
      const pB64 = base64UrlEncode(cleanPayload);

      try {
        const signatureB64 = await signHMAC(hB64, pB64, secretKey, algorithm);
        if (active) {
          setJwtOutput(hB64 + "." + pB64 + "." + signatureB64);
          setSigning(false);
        }
      } catch (error: any) {
        if (active) {
          setJwtOutput("");
          setSigningError(error.message || "JWT signing failed. No token was generated.");
          setSigning(false);
        }
      }
    }

    compileToken();

    return () => {
      active = false;
    };
  }, [headerStr, payloadStr, secretKey, algorithm]);

  const setTimestampOffset = (seconds: number) => {
    try {
      const parsed = JSON.parse(payloadStr);
      const nowEpoch = Math.floor(Date.now() / 1000);
      parsed.iat = nowEpoch;
      parsed.exp = nowEpoch + seconds;
      setPayloadStr(JSON.stringify(parsed, null, 2));
    } catch {
      setPayloadError("Cannot adjust timestamps on malformed payload JSON.");
    }
  };

  const handleCopy = () => {
    if (!jwtOutput) return;
    navigator.clipboard.writeText(jwtOutput).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  };

  const getSplitJwtPreview = () => {
    if (!jwtOutput) return null;
    const parts = jwtOutput.split(".");
    return {
      header: parts[0] || "",
      payload: parts[1] || "",
      signature: parts[2] || ""
    };
  };

  const previewParts = getSplitJwtPreview();

  return (
    <div className="bg-white rounded-2xl border border-slate-200/95 shadow-xl p-6 md:p-8" id="jwt-generator-app">
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <p className="text-sm font-semibold text-slate-500">
          {et.jwtSubtitle || "Build, customize, and digitally sign standard JSON Web Tokens in your browser, completely offline."}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left / Settings Column */}
        <div className="lg:col-span-5 space-y-5">
          <div className="bg-slate-50 border border-slate-200/60 rounded-2xl p-5 space-y-4">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 flex items-center gap-1.5 border-b border-slate-200/50 pb-2">
              <Settings className="w-3.5 h-3.5" /> {et.jwtSignatureKeyParams || "Signature Key Parameters"}
            </h3>

            {/* Alg Picker */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-700">{et.jwtHashingCryptoAlgo || "Hashing Cryptographic Algorithm:"}</label>
              <select
                value={algorithm}
                onChange={(e) => handleAlgChange(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-slate-250 bg-white rounded-lg focus:outline-none focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500 font-semibold"
              >
                <option value="HS256">Symmetric HS256 (HMAC + SHA-256)</option>
                <option value="HS384">Symmetric HS384 (HMAC + SHA-384)</option>
                <option value="HS512">Symmetric HS512 (HMAC + SHA-512)</option>
              </select>
            </div>

            {/* Secret key */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-700">{et.jwtSignatureSecretKey || "Signature Secret Password Key:"}</label>
              <input
                type="password"
                value={secretKey}
                onChange={(e) => setSecretKey(e.target.value)}
                placeholder="Enter a strong, private HMAC secret"
                className="w-full px-3 py-2 font-mono text-xs border border-slate-250 bg-white rounded-lg focus:outline-none focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500"
              />
              {signingError && (
                <p className="text-xs font-semibold text-rose-600" role="alert">{signingError}</p>
              )}
              <p className="text-[11px] text-slate-500">Use a high-entropy secret. Never use this example token as a production credential.</p>
            </div>

            {/* Timestamps helper */}
            <div className="space-y-1.5 pt-2">
              <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-slate-400" /> {et.jwtAutoSetLifetime || "Auto-set Lifetime Interval:"}
              </label>
              <div className="grid grid-cols-3 gap-2">
                <button
                  onClick={() => setTimestampOffset(3600)}
                  className="px-2 py-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded text-[10px] font-bold tracking-wide uppercase cursor-pointer"
                >
                  {et.jwtPlus1Hour || "+1 Hour"}
                </button>
                <button
                  onClick={() => setTimestampOffset(86400)}
                  className="px-2 py-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded text-[10px] font-bold tracking-wide uppercase cursor-pointer"
                >
                  {et.jwtPlus24Hours || "+24 Hours"}
                </button>
                <button
                  onClick={() => setTimestampOffset(604800)}
                  className="px-2 py-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded text-[10px] font-bold tracking-wide uppercase cursor-pointer"
                >
                  {et.jwtPlus7Days || "+7 Days"}
                </button>
              </div>
            </div>
          </div>

          {/* Render JSON Header input */}
          <div className="space-y-2">
            <h3 className="text-xs font-extrabold uppercase text-slate-500 tracking-wider">
              {et.jwtTokenJsonHeader || "Token JSON Header Segment"}
            </h3>
            <textarea
              value={headerStr}
              onChange={(e) => setHeaderStr(e.target.value)}
              className="w-full h-28 p-3 font-mono text-xs border border-slate-200 bg-red-50/10 focus:ring-4 focus:ring-red-100 focus:border-red-400 rounded-xl leading-relaxed"
            />
            {headerError && (
              <div className="text-[10px] font-bold text-red-650 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{headerError}</span>
              </div>
            )}
          </div>

          {/* Render JSON Payload input */}
          <div className="space-y-2">
            <h3 className="text-xs font-extrabold uppercase text-slate-500 tracking-wider">
              {et.jwtTokenJsonPayload || "Token JSON Payload claims variables"}
            </h3>
            <textarea
              value={payloadStr}
              onChange={(e) => setPayloadStr(e.target.value)}
              className="w-full h-64 p-3 font-mono text-xs border border-slate-200 bg-blue-50/10 focus:ring-4 focus:ring-blue-100 focus:border-blue-400 rounded-xl leading-relaxed"
            />
            {payloadError && (
              <div className="text-[10px] font-bold text-red-600 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{payloadError}</span>
              </div>
            )}
          </div>
        </div>

        {/* Right / Generated JWT Preview Panel */}
        <div className="lg:col-span-7 space-y-6">
          <div className="flex items-center justify-between">
            <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
              <Lock className="w-4 h-4 text-indigo-600" /> {ws.outputResult}
            </label>
            {jwtOutput && (
              <button
                onClick={handleCopy}
                className="flex items-center space-x-1.5 px-3 py-1.5 bg-amber-500 hover:bg-amber-600 active:scale-98 text-slate-950 font-bold rounded-lg text-xs transition-colors cursor-pointer"
              >
                {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                <span>{copied ? ws.copied : ws.copy}</span>
              </button>
            )}
          </div>

          {jwtOutput ? (
            <div className="space-y-5">
              {/* Massive token output container with custom segmentation colors */}
              <div className="relative border border-slate-250 rounded-2xl bg-slate-950 shadow-inner p-5 flex flex-col justify-between overflow-x-auto min-h-[140px]">
                {signing ? (
                  <div className="text-slate-400 font-mono text-xs italic flex items-center space-x-2 py-8 justify-center">
                    <RefreshCw className="w-3.5 h-3.5 animate-spin text-indigo-500" />
                    <span>{et.jwtSigningDigitalPacket || "Signing claims digital packet..."}</span>
                  </div>
                ) : (
                  <div className="font-mono text-xs leading-relaxed select-all break-all cursor-text py-2">
                    {previewParts && (
                      <>
                        <span className="text-rose-400 font-bold" title="Header part">
                          {previewParts.header}
                        </span>
                        <span className="text-white">.</span>
                        <span className="text-sky-400 font-bold" title="Payload claims">
                          {previewParts.payload}
                        </span>
                        <span className="text-white">.</span>
                        <span className="text-teal-400 font-bold" title="HMAC Signature crypto segment">
                          {previewParts.signature}
                        </span>
                      </>
                    )}
                  </div>
                )}
                
                <div className="border-t border-slate-800 pt-3 mt-4 flex flex-wrap justify-between text-[10px] text-slate-500 font-bold">
                  <span>{et.jwtSegmentsLink || "SEGMENTS LINK:"}</span>
                  <div className="flex space-x-4">
                    <span className="text-rose-400 font-bold">{et.jwtRedHeader || "● RED = HEADER"}</span>
                    <span className="text-sky-400 font-bold">{et.jwtBluePayload || "● BLUE = PAYLOAD"}</span>
                    <span className="text-teal-400 font-bold">{et.jwtTealSignature || "● TEAL = SIGNATURE"}</span>
                  </div>
                </div>
              </div>

              {/* Verify configuration blocks */}
              <div className="flex items-start gap-3 p-4 bg-emerald-50 border border-emerald-250/55 rounded-xl text-emerald-800">
                <CheckCircle className="w-5 h-5 shrink-0 text-emerald-600 mt-0.5 animate-pulse" />
                <div className="text-xs space-y-1">
                  <p className="font-bold">{et.jwtSigCompiledSuccess || "Digital Signature Compiled Successfully"}</p>
                  <p className="text-[11px] opacity-90 leading-relaxed font-medium">
                    {et.jwtSigSuccessDesc || "This token conforms to basic RFC 7519 JSON Web Token requirements. You can copy/paste it into your client authorization headers to verify mock security routes."}
                  </p>
                </div>
              </div>

              {/* Developer validation steps */}
              <div className="bg-slate-50 border border-slate-200/60 rounded-2xl p-5 space-y-3">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 flex items-center gap-1.5 pb-2 border-b border-slate-200/50">
                  <FileCode className="w-3.5 h-3.5" /> {et.jwtHowToUseHeader || "How to use in HTTP Header requests:"}
                </h4>
                <div className="bg-slate-900 border border-slate-950 p-4 rounded-xl relative">
                  <pre className="text-indigo-300 font-mono text-[10px] leading-relaxed whitespace-pre overflow-x-auto">
                    {`// Standard Authorization Request Headers\n` +
                     `fetch("https://api.example.com/data", {\n` +
                     `  headers: {\n` +
                     `    "Authorization": "Bearer ${jwtOutput ? jwtOutput.substring(0, 32) + "..." : "TOKEN"}"\n` +
                     `  }\n` +
                     `});`}
                  </pre>
                </div>
              </div>
            </div>
          ) : (
            <div className="p-16 border-2 border-dashed border-slate-100 rounded-xl text-center flex flex-col items-center justify-center space-y-2">
              <Lock className="w-10 h-10 text-slate-300" />
              <p className="text-xs font-bold text-slate-400">{et.jwtClaimsIncomplete || "Claims validation incomplete"}</p>
              <p className="text-[11px] text-slate-400 max-w-sm">
                {et.jwtClaimsIncompleteDesc || "Ensure both Header and Payload contain valid syntax-compliant JSON code blocks to sign digital parameters."}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
