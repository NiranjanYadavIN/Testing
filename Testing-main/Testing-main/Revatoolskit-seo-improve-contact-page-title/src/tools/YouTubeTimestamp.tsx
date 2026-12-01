import { useState, useMemo } from "react";
import { Copy, Check, RotateCcw, Youtube, Video, Clock, Share2, Code, Sliders, ExternalLink } from "lucide-react";
import { useI18n } from "../i18n/context";

export default function YouTubeTimestamp() {
  const { batch15 } = useI18n();
  const [inputUrl, setInputUrl] = useState("https://www.youtube.com/watch?v=dQw4w9WgXcQ");
  const [minutes, setMinutes] = useState(1);
  const [seconds, setSeconds] = useState(25);
  const [copiedLink, setCopiedLink] = useState<string | null>(null);

  // Parse input Youtube URL to extract Video ID
  const parsedVideo = useMemo(() => {
    if (!inputUrl) return { id: "", error: "Please enter a URL" };
    
    try {
      const trimmed = inputUrl.trim();
      let videoId = "";
      
      // Case 1: Standard desktop watch url
      if (trimmed.includes("youtube.com/watch")) {
        const urlParams = new URLSearchParams(new URL(trimmed).search);
        videoId = urlParams.get("v") || "";
      }
      // Case 2: Shortened share url
      else if (trimmed.includes("youtu.be/")) {
        const pathParts = new URL(trimmed).pathname.split("/");
        videoId = pathParts[1] || "";
      }
      // Case 3: Shorts url
      else if (trimmed.includes("youtube.com/shorts/")) {
        const pathParts = new URL(trimmed).pathname.split("/");
        const index = pathParts.indexOf("shorts");
        if (index !== -1 && pathParts[index + 1]) {
          videoId = pathParts[index + 1].split("?")[0];
        }
      }
      // Case 4: Embed url
      else if (trimmed.includes("youtube.com/embed/")) {
        const pathParts = new URL(trimmed).pathname.split("/");
        const index = pathParts.indexOf("embed");
        if (index !== -1 && pathParts[index + 1]) {
          videoId = pathParts[index + 1].split("?")[0];
        }
      }

      if (videoId && videoId.length === 11) {
        return { id: videoId, error: null };
      }
      return { id: "", error: "Could not identify a standard 11-character video ID" };
    } catch {
      return { id: "", error: "Invalid URL syntax" };
    }
  }, [inputUrl]);

  // Convert separate parts into total cumulative seconds
  const totalSeconds = useMemo(() => {
    return Math.max(0, minutes * 60 + seconds);
  }, [minutes, seconds]);

  // Quick incremental adjustments
  const adjustTime = (amount: number) => {
    const nextTotal = Math.max(0, totalSeconds + amount);
    setMinutes(Math.floor(nextTotal / 60));
    setSeconds(nextTotal % 60);
  };

  // Compile output varieties
  const generatedLinks = useMemo(() => {
    const videoId = parsedVideo.id || "dQw4w9WgXcQ";
    
    // Classic short format
    const shortT = `https://youtu.be/${videoId}?t=${totalSeconds}`;
    
    // Desktop long format
    const letterT = `https://www.youtube.com/watch?v=${videoId}&t=${minutes}m${seconds}s`;
    
    // HTML player embed tag
    const embedTag = `<iframe width="560" height="315" src="https://www.youtube.com/embed/${videoId}?start=${totalSeconds}" frameborder="0" allowfullscreen></iframe>`;

    return { shortT, letterT, embedTag };
  }, [parsedVideo.id, totalSeconds, minutes, seconds]);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedLink(id);
      setTimeout(() => setCopiedLink(null), 1800);
    });
  };

  return (
    <div className="space-y-8" id="yt-timestamp-root">
      {/* Workspace Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Parameters Setup Panel */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/80 shadow-md p-6 space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <h3 className="text-lg font-bold font-display text-slate-800 flex items-center space-x-2">
              <Youtube className="w-5 h-5 text-rose-500" />
              <span>Video & Time Parameters</span>
            </h3>
            <button
              onClick={() => {
                setInputUrl("https://www.youtube.com/watch?v=dQw4w9WgXcQ");
                setMinutes(1);
                setSeconds(25);
              }}
              className="text-xs text-slate-500 hover:text-slate-800 flex items-center space-x-1"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>

          {/* YouTube Video URL Input */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
              Source YouTube URL
            </label>
            <div className="relative">
              <input
                type="text"
                value={inputUrl}
                onChange={(e) => setInputUrl(e.target.value)}
                placeholder="Paste desktop, mobile share, embeds, or short links..."
                className="w-full h-11 pl-11 pr-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-rose-500/10 focus:border-rose-500 outline-none text-slate-800 text-sm transition-all"
                id="yt-url-input"
              />
              <Video className="absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
            </div>
            {parsedVideo.error ? (
              <p className="text-xs text-rose-500">{parsedVideo.error}</p>
            ) : (
              <p className="text-[11px] text-emerald-600 font-mono">
                ✓ Identified Video ID: <strong className="font-bold">{parsedVideo.id}</strong>
              </p>
            )}
          </div>

          {/* Direct Timestamp controls */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                Target Timeline Timestamp
              </span>
              <div className="flex items-center space-x-1.5 text-xs text-rose-600 font-bold bg-rose-50 border border-rose-100 px-2.5 py-1 rounded-full">
                <Clock className="w-3.5 h-3.5" />
                <span>Starts at: {minutes}m {seconds}s ({totalSeconds}s total)</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {/* Minutes Spinner */}
              <div className="space-y-1 bg-slate-50 border border-slate-200/50 p-3 rounded-xl text-center">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-1">
                  Minutes
                </label>
                <div className="flex items-center justify-center space-x-3">
                  <button
                    type="button"
                    onClick={() => setMinutes(Math.max(0, minutes - 1))}
                    className="w-8 h-8 rounded-full bg-white hover:bg-slate-100 border border-slate-200 shadow-sm text-sm font-bold transition flex items-center justify-center"
                  >
                    -
                  </button>
                  <span className="text-lg font-bold font-mono text-slate-800 min-w-[32px]">
                    {minutes}
                  </span>
                  <button
                    type="button"
                    onClick={() => setMinutes(minutes + 1)}
                    className="w-8 h-8 rounded-full bg-white hover:bg-slate-100 border border-slate-200 shadow-sm text-sm font-bold transition flex items-center justify-center"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Seconds Spinner */}
              <div className="space-y-1 bg-slate-50 border border-slate-200/50 p-3 rounded-xl text-center">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-1">
                  Seconds
                </label>
                <div className="flex items-center justify-center space-x-3">
                  <button
                    type="button"
                    onClick={() => {
                      if (seconds === 0) {
                        if (minutes > 0) {
                          setMinutes(minutes - 1);
                          setSeconds(59);
                        }
                      } else {
                        setSeconds(seconds - 1);
                      }
                    }}
                    className="w-8 h-8 rounded-full bg-white hover:bg-slate-100 border border-slate-200 shadow-sm text-sm font-bold transition flex items-center justify-center"
                  >
                    -
                  </button>
                  <span className="text-lg font-bold font-mono text-slate-800 min-w-[32px]">
                    {seconds}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      if (seconds === 59) {
                        setMinutes(minutes + 1);
                        setSeconds(0);
                      } else {
                        setSeconds(seconds + 1);
                      }
                    }}
                    className="w-8 h-8 rounded-full bg-white hover:bg-slate-100 border border-slate-200 shadow-sm text-sm font-bold transition flex items-center justify-center"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            {/* Quick Adjustment Buttons */}
            <div className="flex flex-wrap gap-2 pt-1">
              <button
                type="button"
                onClick={() => adjustTime(-30)}
                className="px-2.5 py-1.5 text-xs bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-600 font-semibold rounded-lg transition"
              >
                -30s
              </button>
              <button
                type="button"
                onClick={() => adjustTime(-10)}
                className="px-2.5 py-1.5 text-xs bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-600 font-semibold rounded-lg transition"
              >
                -10s
              </button>
              <button
                type="button"
                onClick={() => adjustTime(10)}
                className="px-2.5 py-1.5 text-xs bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-600 font-semibold rounded-lg transition"
              >
                +10s
              </button>
              <button
                type="button"
                onClick={() => adjustTime(30)}
                className="px-2.5 py-1.5 text-xs bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-600 font-semibold rounded-lg transition"
              >
                +30s
              </button>
              <button
                type="button"
                onClick={() => adjustTime(60)}
                className="px-2.5 py-1.5 text-xs bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-600 font-semibold rounded-lg transition"
              >
                +1m
              </button>
              <button
                type="button"
                onClick={() => adjustTime(300)}
                className="px-2.5 py-1.5 text-xs bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-600 font-semibold rounded-lg transition"
              >
                +5m
              </button>
            </div>
          </div>
        </div>

        {/* Right Output Panel & Embed Player */}
        <div className="lg:col-span-5 bg-gradient-to-br from-slate-900 to-slate-950 text-white rounded-2xl border border-slate-800 shadow-xl p-6 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-slate-400 flex items-center space-x-2 border-b border-white/[0.08] pb-3">
              <Share2 className="w-4 h-4 text-rose-500" />
              <span>Interactive Player & Share Results</span>
            </h4>

            {/* Embed Video Simulator */}
            {!parsedVideo.error && parsedVideo.id ? (
              <div className="space-y-4">
                <div className="rounded-xl overflow-hidden border border-slate-800 bg-black aspect-video shadow-lg relative group">
                  <iframe
                    title="Live YouTube Timestamp Player"
                    src={`https://www.youtube.com/embed/${parsedVideo.id}?start=${totalSeconds}`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full object-cover"
                  ></iframe>
                </div>
                <div className="text-center">
                  <a
                    href={generatedLinks.shortT}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-1.5 text-xs text-rose-400 hover:text-rose-300 font-semibold bg-white/[0.04] px-3 py-1.5 rounded-lg border border-white/[0.08]"
                  >
                    <span>{batch15.testInNewTab}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ) : (
              <div className="py-12 text-center text-slate-500">
                <Youtube className="w-12 h-12 text-slate-600 mx-auto mb-2" />
                <p className="text-xs">Provide a valid YouTube URL to loads the player preview.</p>
              </div>
            )}

            {/* Generated links container */}
            <div className="space-y-3 pt-2">
              
              {/* Output 1: Mobile format */}
              <div className="space-y-1">
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
                  Shortened Link (Recommended)
                </span>
                <div className="flex items-center space-x-2 bg-slate-850 border border-slate-800 rounded-lg p-2 overflow-hidden">
                  <span className="text-xs font-mono select-all truncate text-rose-400 grow">
                    {generatedLinks.shortT}
                  </span>
                  <button
                    onClick={() => handleCopy(generatedLinks.shortT, "short")}
                    className="shrink-0 p-1.5 hover:bg-slate-800 rounded text-slate-300"
                  >
                    {copiedLink === "short" ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              {/* Output 2: Long format */}
              <div className="space-y-1">
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
                  Alternate Desktop Link (&t=XmYs)
                </span>
                <div className="flex items-center space-x-2 bg-slate-850 border border-slate-800 rounded-lg p-2 overflow-hidden">
                  <span className="text-xs font-mono select-all truncate text-rose-400 grow">
                    {generatedLinks.letterT}
                  </span>
                  <button
                    onClick={() => handleCopy(generatedLinks.letterT, "letter")}
                    className="shrink-0 p-1.5 hover:bg-slate-800 rounded text-slate-300"
                  >
                    {copiedLink === "letter" ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              {/* Output 3: Embed Iframe */}
              <div className="space-y-1">
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
                  HTML Iframe Embed Tag (?start=X)
                </span>
                <div className="flex items-center space-x-2 bg-slate-850 border border-slate-800 rounded-lg p-2 overflow-hidden">
                  <span className="text-xs font-mono select-all truncate text-rose-400 grow">
                    {generatedLinks.embedTag}
                  </span>
                  <button
                    onClick={() => handleCopy(generatedLinks.embedTag, "embed")}
                    className="shrink-0 p-1.5 hover:bg-slate-800 rounded text-slate-300"
                  >
                    {copiedLink === "embed" ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

            </div>

          </div>

          <div className="border-t border-slate-850 pt-3 text-center">
            <span className="text-[10px] font-mono text-slate-500">
              Generated URLs utilize clean standard parameters to prevent video loading loops.
            </span>
          </div>

        </div>

      </div>
    </div>
  );
}
