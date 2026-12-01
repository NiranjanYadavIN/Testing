import { useState, useEffect } from "react";
import { 
  Copy, 
  Check, 
  Unlock, 
  Info, 
  AlertCircle,
  FileCode,
  Calendar,
  Clock,
  ExternalLink
} from "lucide-react";
import { useI18n } from "../i18n";

// Standard base64url decoding supporting unicode
function decodeBase64Url(str: string): string {
  let base64 = str.replace(/-/g, "+").replace(/_/g, "/");
  while (base64.length % 4) {
    base64 += "=";
  }
  try {
    return decodeURIComponent(
      atob(base64)
        .split("")
        .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
        .join("")
    );
  } catch {
    try {
      return atob(base64);
    } catch {
      throw new Error("Failed to decode base64 string segment.");
    }
  }
}

// Format date nicely
function formatDate(epoch: number): string {
  try {
    const d = new Date(epoch * 1000);
    return d.toLocaleString();
  } catch {
    return "Invalid date";
  }
}

function encodeJwtSegment(value: Record<string, unknown>): string {
  const bytes = new TextEncoder().encode(JSON.stringify(value));
  const binary = Array.from(bytes, (byte) => String.fromCharCode(byte)).join("");
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=/g, "");
}

function createSampleJwt(): string {
  const now = Math.floor(Date.now() / 1000);
  const header = { alg: "HS256", typ: "JWT" };
  const payload = {
    sub: "sample-user-123",
    name: "Sample User",
    admin: false,
    roles: ["user"],
    email: "sample@example.com",
    iat: now,
    exp: now + 3600,
  };
  // Placeholder only. This signature is not cryptographically valid.
  return encodeJwtSegment(header) + "." + encodeJwtSegment(payload) + ".c2FtcGxlLXNpZ25hdHVyZQ";
}

export default function JwtDecoder() {
  const { ws } = useI18n();
  const [token, setToken] = useState("");
  const [error, setError] = useState<string | null>(null);
  
  const [headerPayload, setHeaderPayload] = useState<{
    headerRaw: string;
    payloadRaw: string;
    headerJson: any;
    payloadJson: any;
    signaturePart: string;
  } | null>(null);

  const [copiedSection, setCopiedSection] = useState<string | null>(null);

  // Trigger decode on token changes
  useEffect(() => {
    if (!token.trim()) {
      setHeaderPayload(null);
      setError(null);
      return;
    }

    try {
      const parts = token.trim().split(".");
      if (parts.length !== 3) {
        throw new Error("A standard JWT must have 3 sections separated by dots.");
      }

      const headerRaw = decodeBase64Url(parts[0]);
      const payloadRaw = decodeBase64Url(parts[1]);
      const signaturePart = parts[2] || "";

      let headerJson = {};
      let payloadJson = {};

      try {
        headerJson = JSON.parse(headerRaw);
      } catch {
        headerJson = { warning: "Header is not perfectly valid JSON", raw: headerRaw };
      }

      try {
        payloadJson = JSON.parse(payloadRaw);
      } catch {
        payloadJson = { warning: "Payload is not perfectly valid JSON", raw: payloadRaw };
      }

      setHeaderPayload({
        headerRaw,
        payloadRaw,
        headerJson,
        payloadJson,
        signaturePart
      });
      setError(null);
    } catch (e: any) {
      setError(e.message || "Invalid JWT formatting. Make sure it contains dots.");
      setHeaderPayload(null);
    }
  }, [token]);

  const loadSample = () => {
    setToken(createSampleJwt());
  };

  const handleCopyText = (text: string, id: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedSection(id);
      setTimeout(() => setCopiedSection(null), 1500);
    });
  };

  // Compute expiration status
  const getExpirationStatus = (exp: any) => {
    if (typeof exp !== "number" || !Number.isFinite(exp)) return null;
    const now = Math.floor(Date.now() / 1000);
    const diff = exp - now;
    if (diff <= 0) {
      return {
        expired: true,
        text: "Expiry claim: expired",
        color: "text-rose-600 bg-rose-50 border-rose-200",
        message: "The exp claim is in the past. Signature verification is not performed by this decoder."
      };
    } else {
      const mins = Math.floor(diff / 60);
      const hours = Math.floor(mins / 60);
      const days = Math.floor(hours / 24);

      let countdown = "";
      if (days > 0) countdown = `${days} days remaining`;
      else if (hours > 0) countdown = `${hours} hours remaining`;
      else countdown = `${mins} minutes remaining`;

      return {
        expired: false,
        text: "Expiry claim: not expired",
        color: "text-emerald-600 bg-emerald-50 border-emerald-200",
        message: "The exp claim is in the future (" + countdown + ", " + formatDate(exp) + "). The signature is not verified, so the token is not confirmed as authentic."
      };
    }
  };

  const expStatus = headerPayload?.payloadJson ? getExpirationStatus(headerPayload.payloadJson.exp) : null;

  return (
    <div className="bg-white rounded-2xl border border-slate-200/95 shadow-xl p-6 md:p-8" id="jwt-decoder-app">
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <p className="text-sm font-semibold text-slate-500">
          {ws.tokenInsights}
        </p>
        <button
          onClick={loadSample}
          className="shrink-0 px-4 py-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-bold rounded-lg text-xs transition-colors cursor-pointer"
        >
          {ws.loadDemoToken}
        </button>
      </div>

      <div className="mb-5 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs leading-relaxed text-amber-900" role="note">
        This tool only decodes JWT segments. It does not verify the signature or prove that a token is authentic. Treat decoded claims as untrusted until your backend verifies the signature and allowed algorithm.
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Side: Encoded JWT Input */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-500">
              {ws.encodedToken}
            </label>
            {token && (
              <button
                onClick={() => setToken("")}
                className="text-xs text-slate-400 hover:text-slate-600 font-semibold cursor-pointer"
              >
                {ws.clear}
              </button>
            )}
          </div>

          <div className="relative">
            <textarea
              value={token}
              onChange={(e) => setToken(e.target.value)}
              placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c"
              className="w-full h-80 px-4 py-4 font-mono text-sm border border-slate-200 bg-slate-50 rounded-xl focus:outline-none focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500 resize-none leading-relaxed transition-all break-all shadow-inner"
            />
          </div>

          {error && (
            <div className="flex items-start gap-2.5 p-4 bg-rose-50 border border-rose-200 rounded-xl text-rose-700">
              <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-rose-600" />
              <div className="text-xs font-bold leading-relaxed">{error}</div>
            </div>
          )}

          {!token && (
            <div className="p-8 border-2 border-dashed border-slate-100 rounded-xl text-center flex flex-col items-center justify-center space-y-2">
              <Unlock className="w-8 h-8 text-slate-300" />
              <p className="text-xs font-bold text-slate-400">{ws.claimsGlossary}</p>
              <p className="text-[11px] text-slate-400 max-w-sm">
                {ws.secureIsolationDesc}
              </p>
            </div>
          )}

          {headerPayload && (
            <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-4 space-y-3.5">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <Info className="w-3.5 h-3.5" /> {ws.tokenInsights}
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3 bg-white border border-slate-200/50 rounded-lg">
                  <div className="text-[10px] uppercase font-bold text-slate-400">{ws.algorithm}</div>
                  <div className="font-mono font-bold text-indigo-700 mt-0.5">
                    {headerPayload.headerJson.alg || "N/A"}
                  </div>
                </div>
                <div className="p-3 bg-white border border-slate-200/50 rounded-lg">
                  <div className="text-[10px] uppercase font-bold text-slate-400">{ws.tokenType}</div>
                  <div className="font-mono font-bold text-slate-700 mt-0.5">
                    {headerPayload.headerJson.typ || "N/A"}
                  </div>
                </div>
              </div>
              
              {expStatus && (
                <div className={`p-3.5 border rounded-lg ${expStatus.color} flex items-start gap-2.5`}>
                  <Clock className="w-4 h-4 shrink-0 mt-0.5" />
                  <div className="space-y-0.5">
                    <div className="font-bold text-xs">{expStatus.text}</div>
                    <div className="text-[11px] opacity-90 font-medium leading-relaxed">{expStatus.message}</div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right Side: Decoded claims payload & metadata structure */}
        <div className="space-y-6">
          {headerPayload ? (
            <div className="space-y-6">
              {/* Header Box (Red Accent) */}
              <div className="border border-red-200 rounded-xl overflow-hidden shadow-sm">
                <div className="bg-red-50 px-4 py-3 border-b border-red-100 flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse" />
                    <span className="font-mono font-bold text-xs text-red-900 uppercase tracking-wider">
                      {ws.tokenHeader}
                    </span>
                  </div>
                  <button
                    onClick={() => handleCopyText(JSON.stringify(headerPayload.headerJson, null, 2), "header")}
                    className="flex items-center space-x-1.5 px-2 py-1 hover:bg-red-150 rounded text-xs font-semibold text-red-700 transition-colors cursor-pointer"
                  >
                    {copiedSection === "header" ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedSection === "header" ? ws.copied : ws.copy}</span>
                  </button>
                </div>
                <div className="p-4 bg-red-50/20 font-mono text-xs text-red-800 whitespace-pre overflow-x-auto leading-relaxed max-h-48">
                  {JSON.stringify(headerPayload.headerJson, null, 2)}
                </div>
              </div>

              {/* Payload Box (Blue Accent) */}
              <div className="border border-blue-200 rounded-xl overflow-hidden shadow-sm">
                <div className="bg-blue-50 px-4 py-3 border-b border-blue-100 flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-blue-500" />
                    <span className="font-mono font-bold text-xs text-blue-900 uppercase tracking-wider">
                      {ws.tokenPayload}
                    </span>
                  </div>
                  <button
                    onClick={() => handleCopyText(JSON.stringify(headerPayload.payloadJson, null, 2), "payload")}
                    className="flex items-center space-x-1.5 px-2 py-1 hover:bg-blue-150 rounded text-xs font-semibold text-blue-700 transition-colors cursor-pointer"
                  >
                    {copiedSection === "payload" ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedSection === "payload" ? ws.copied : ws.copy}</span>
                  </button>
                </div>
                <div className="p-4 bg-blue-50/20 font-mono text-xs text-blue-800 whitespace-pre overflow-x-auto leading-relaxed max-h-80">
                  {JSON.stringify(headerPayload.payloadJson, null, 2)}
                </div>
              </div>

              {/* Claims Breakdown Table */}
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                  <FileCode className="w-4 h-4 text-slate-400" /> {ws.claimsGlossary}
                </h4>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="border-b border-slate-200">
                        <th className="py-2.5 font-bold text-slate-500 w-1/4">{ws.claimKey}</th>
                        <th className="py-2.5 font-bold text-slate-500 w-1/3">{ws.claimValue}</th>
                        <th className="py-2.5 font-bold text-slate-500">{ws.claimDescription}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {Object.entries(headerPayload.payloadJson).map(([key, value]) => {
                        let desc = "Custom claim";
                        let valStr = String(value);

                        if (key === "sub") desc = "Subject (User ID)";
                        else if (key === "iss") desc = "Issuer";
                        else if (key === "aud") desc = "Audience";
                        else if (key === "exp") {
                          desc = "Expiration Time";
                          valStr = formatDate(Number(value));
                        } else if (key === "iat") {
                          desc = "Issued At";
                          valStr = formatDate(Number(value));
                        } else if (key === "nbf") {
                          desc = "Not Before Time";
                          valStr = formatDate(Number(value));
                        } else if (key === "jti") desc = "JWT ID";
                        else if (key === "roles" || key === "role") desc = "Roles / Permissions";
                        else if (key === "email") desc = "Email";

                        return (
                          <tr key={key} className="border-b border-slate-100 last:border-0 hover:bg-slate-100/50">
                            <td className="py-2 font-mono font-bold text-blue-700">{key}</td>
                            <td className="py-2 font-mono text-slate-655 font-medium select-all break-all max-w-[150px]">{valStr}</td>
                            <td className="py-2 text-slate-500 font-medium">{desc}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          ) : (
            <div className="h-full border border-slate-200/80 rounded-2xl bg-slate-50/50 flex flex-col items-center justify-center p-8 py-24 text-center">
              <div className="w-12 h-12 rounded-full bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-500 mb-4 animate-bounce">
                <Unlock className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-slate-800 text-sm">{ws.encodedToken}</h3>
              <p className="text-xs text-slate-400 mt-2 max-w-sm">
                {ws.tokenInsights}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
