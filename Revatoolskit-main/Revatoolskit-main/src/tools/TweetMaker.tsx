import React, { useState, useRef, useEffect, useMemo } from "react";
import { Copy, Check, RotateCcw, Sliders, Image as ImageIcon, CheckCircle2, Heart, MessageCircle, Repeat2, Bookmark, Eye, Download } from "lucide-react";
import { useI18n } from "../i18n/context";

type VerifiedType = "none" | "blue" | "gold" | "grey";
type ThemeType = "light" | "dim" | "dark";

export default function TweetMaker() {
  const { batch7SocialText: t, batch9, batch15 } = useI18n();
  const [theme, setTheme] = useState<ThemeType>("dim");
  const [displayName, setDisplayName] = useState("Alpha Innovator ");
  const [username, setUsername] = useState("alpha_builder");
  const [verifiedType, setVerifiedType] = useState<VerifiedType>("blue");
  const [tweetText, setTweetText] = useState("Learning to build web apps is like unlocking a superpower. ⚡ No servers, no margins, pure focus. What are you building today? #buildinpublic #dev");
  const [customDate, setCustomDate] = useState("10:45 AM · Jun 9, 2026");
  
  // Engagement counters
  const [replies, setReplies] = useState("422");
  const [reposts, setReposts] = useState("1.8K");
  const [likes, setLikes] = useState("15.2K");
  const [bookmarks, setBookmarks] = useState("840");
  const [views, setViews] = useState("142K");

  // Avatar Image Upload
  const [avatarSrc, setAvatarSrc] = useState<string>("");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [imageUrlError, setImageUrlError] = useState("");

  const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        setImageUrlError(batch9.imageLimitExceeded);
        return;
      }
      setImageUrlError("");
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === "string") {
          setAvatarSrc(reader.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const clearAvatar = () => {
    setAvatarSrc("");
    setImageUrlError("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  // Helper theme styles
  const themeClasses = useMemo(() => {
    switch (theme) {
      case "light":
        return {
          wrapper: "bg-white text-slate-900 border-slate-200",
          metaText: "text-slate-500",
          divider: "border-slate-100",
          accentBlue: "text-[#1d9bf0]",
          badgeFill: "#1d9bf0",
          badgeBorder: "#ffffff"
        };
      case "dim":
        return {
          wrapper: "bg-[#15202b] text-white border-[#38444d]",
          metaText: "text-slate-400",
          divider: "border-[#38444d]",
          accentBlue: "text-[#1d9bf0]",
          badgeFill: "#1d9bf0",
          badgeBorder: "#15202b"
        };
      case "dark":
        return {
          wrapper: "bg-black text-white border-slate-800",
          metaText: "text-slate-500",
          divider: "border-slate-800",
          accentBlue: "text-[#1d9bf0]",
          badgeFill: "#1d9bf0",
          badgeBorder: "#000000"
        };
    }
  }, [theme]);

  // Highlighting hashtags, handles and symbols live on-screen
  const highlightedContent = useMemo(() => {
    if (!tweetText) return <span className="opacity-40 italic">Type something...</span>;
    return tweetText.split(/(\s+)/).map((part, index) => {
      if (part.startsWith("#") && part.length > 1) {
        return <span key={index} className="text-[#1d9bf0] font-medium hover:underline cursor-pointer select-all">{part}</span>;
      }
      if (part.startsWith("@") && part.length > 1) {
        return <span key={index} className="text-[#1d9bf0] font-medium hover:underline cursor-pointer select-all">{part}</span>;
      }
      return part;
    });
  }, [tweetText]);

  // HTML5 canvas drawing engine to create high resolution offline download PNG
  const downloadTweetImage = () => {
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Set high-res pixel scale factor
    const scale = 2;
    const padding = 35;
    const cardWidth = 600;
    
    // Canvas dimensions are computed dynamically based on the text length
    const lines: string[] = [];
    const font = '16px "Inter", "system-ui", "-apple-system", sans-serif';
    ctx.font = font;

    // Wrap text algorithm
    const words = tweetText.split(" ");
    let currentLine = "";
    words.forEach(word => {
      const testLine = currentLine + " " + word;
      const metrics = ctx.measureText(testLine.trim());
      if (metrics.width > (cardWidth - padding * 2 - 20)) {
        lines.push(currentLine.trim());
        currentLine = word;
      } else {
        currentLine = testLine;
      }
    });
    if (currentLine) {
      lines.push(currentLine.trim());
    }

    // Dynamic Height calculation
    const textHeight = lines.length * 24;
    const cardHeight = 160 + textHeight + 90; // avatar block + wrapped text block + counters block

    canvas.width = cardWidth * scale;
    canvas.height = cardHeight * scale;
    ctx.scale(scale, scale);

    // Color maps matching theme
    let bgColor = "#15202b";
    let textColor = "#ffffff";
    let subTextColor = "#8899a6";
    let borderColor = "#38444d";
    let badgeColor = "#1d9bf0";

    if (theme === "light") {
      bgColor = "#ffffff";
      textColor = "#0f1419";
      subTextColor = "#536471";
      borderColor = "#eff3f4";
    } else if (theme === "dark") {
      bgColor = "#000000";
      textColor = "#e7e9ea";
      subTextColor = "#71767b";
      borderColor = "#2f3336";
    }

    if (verifiedType === "gold") badgeColor = "#e7b416";
    if (verifiedType === "grey") badgeColor = "#829aab";

    // Draw background
    ctx.fillStyle = bgColor;
    ctx.fillRect(0, 0, cardWidth, cardHeight);

    // Draw boundary border container
    ctx.strokeStyle = borderColor;
    ctx.lineWidth = 1;
    ctx.strokeRect(1, 1, cardWidth - 2, cardHeight - 2);

    const drawAvatarAndDetails = () => {
      // 1. Draw avatar circular outline
      ctx.save();
      ctx.beginPath();
      ctx.arc(padding + 24, padding + 24, 24, 0, Math.PI * 2);
      ctx.closePath();
      ctx.clip();

      if (avatarSrc) {
        const img = new Image();
        img.src = avatarSrc;
        ctx.drawImage(img, padding, padding, 48, 48);
      } else {
        // Draw elegant placeholder gradient circle
        const gradient = ctx.createLinearGradient(padding, padding, padding + 48, padding + 48);
        gradient.addColorStop(0, "#f97316");
        gradient.addColorStop(1, "#f59e0b");
        ctx.fillStyle = gradient;
        ctx.fillRect(padding, padding, 48, 48);
        ctx.fillStyle = "#ffffff";
        ctx.font = 'bold 20px "Inter"';
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("✨", padding + 24, padding + 24);
      }
      ctx.restore();

      // 2. Draw Display Name
      ctx.fillStyle = textColor;
      ctx.font = 'bold 16px "Inter", "system-ui"';
      ctx.textAlign = "left";
      ctx.textBaseline = "top";
      ctx.fillText(displayName, padding + 60, padding + 4);

      // Draw Verified badge if selected
      const nameWidth = ctx.measureText(displayName).width;
      if (verifiedType !== "none") {
        ctx.fillStyle = badgeColor;
        ctx.beginPath();
        const badgeX = padding + 60 + nameWidth + 6;
        const badgeY = padding + 6;
        ctx.arc(badgeX + 7, badgeY + 7, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#ffffff";
        ctx.font = 'bold 9px "Inter"';
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("✓", badgeX + 7, badgeY + 7);
      }

      // 3. Draw Username
      ctx.fillStyle = subTextColor;
      ctx.font = '14px "Inter"';
      ctx.textAlign = "left";
      ctx.textBaseline = "top";
      ctx.fillText("@" + username, padding + 60, padding + 24);

      // 4. Draw tweet body
      ctx.fillStyle = textColor;
      ctx.font = '16px "Inter"';
      ctx.textBaseline = "top";

      lines.forEach((line, index) => {
        const lineY = padding + 65 + index * 24;
        
        // Custom simple highlight checker for local canvas rendering
        const lineWords = line.split(" ");
        let currentWidth = 0;
        lineWords.forEach((word) => {
          if (word.startsWith("#") || word.startsWith("@")) {
            ctx.fillStyle = "#1d9bf0";
          } else {
            ctx.fillStyle = textColor;
          }
          ctx.fillText(word, padding + currentWidth, lineY);
          currentWidth += ctx.measureText(word + " ").width;
        });
      });

      // 5. Draw Date
      const dateY = padding + 65 + textHeight + 15;
      ctx.fillStyle = subTextColor;
      ctx.font = '13px "Inter"';
      ctx.fillText(customDate, padding, dateY);

      // Draw Separator line
      const sepY = dateY + 25;
      ctx.strokeStyle = borderColor;
      ctx.beginPath();
      ctx.moveTo(padding, sepY);
      ctx.lineTo(cardWidth - padding, sepY);
      ctx.stroke();

      // 6. Draw engagement stats (horizontal row)
      const statsY = sepY + 12;
      ctx.fillStyle = textColor;
      ctx.font = 'bold 14px "Inter"';
      
      const stats = [
        { count: replies, label: t.tweetReplies || "Replies" },
        { count: reposts, label: t.tweetReposts || "Reposts" },
        { count: likes, label: t.tweetLikes || "Likes" },
        { count: bookmarks, label: t.tweetBookmarks || "Bookmarks" }
      ];

      let currX = padding;
      stats.forEach(st => {
        ctx.fillStyle = textColor;
        ctx.font = 'bold 13px "Inter"';
        ctx.fillText(st.count, currX, statsY);
        const valW = ctx.measureText(st.count + " ").width;
        
        ctx.fillStyle = subTextColor;
        ctx.font = '13px "Inter"';
        ctx.fillText(st.label, currX + valW, statsY);
        
        currX += valW + ctx.measureText(st.label).width + 25;
      });
      
      // Save canvas image as PNG file attachment
      const dataURL = canvas.toDataURL("image/png");
      const downloadLink = document.createElement("a");
      downloadLink.href = dataURL;
      downloadLink.download = `fake_tweet_${username}.png`;
      downloadLink.click();
    };

    // To prevent async image drawing glitch, we pre-evaluate image load or draw instantly
    if (avatarSrc) {
      const img = new Image();
      img.onload = () => {
        drawAvatarAndDetails();
      };
      img.src = avatarSrc;
    } else {
      drawAvatarAndDetails();
    }
  };

  return (
    <div className="space-y-8" id="tweet-maker-root">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Control Column */}
        <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200/80 p-6 shadow-md space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <h3 className="text-lg font-bold font-display text-slate-800 flex items-center space-x-2">
              <Sliders className="w-5 h-5 text-amber-500" />
              <span>{t.tweetSettings || "Tweet Mockup Configurations"}</span>
            </h3>
            <button
              onClick={() => {
                setDisplayName("Alpha Innovator ");
                setUsername("alpha_builder");
                setTweetText("Learning to build web apps is like unlocking a superpower. ⚡ No servers, no margins, pure focus. What are you building today? #buildinpublic #dev");
                setCustomDate("10:45 AM · Jun 9, 2026");
                setReplies("422");
                setReposts("1.8K");
                setLikes("15.2K");
                setBookmarks("840");
                setViews("142K");
                setVerifiedType("blue");
              }}
              className="text-xs text-slate-500 hover:text-slate-800 flex items-center space-x-1 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{t.reset || "Reset parameters"}</span>
            </button>
          </div>

          {/* Theme selection */}
          <div className="space-y-2">
            <span className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
              {t.tweetTheme || "X Card Visual Canvas Theme"}
            </span>
            <div className="grid grid-cols-3 gap-2">
              {[
                { type: "light" as ThemeType, label: t.tweetThemeLight || "Light" },
                { type: "dim" as ThemeType, label: t.tweetThemeDim || "Dim" },
                { type: "dark" as ThemeType, label: t.tweetThemeDark || "Dark" }
              ].map((item) => (
                <button
                  key={item.type}
                  onClick={() => setTheme(item.type)}
                  type="button"
                  className={`py-2 px-3 text-xs font-bold border rounded-xl capitalize transition-all cursor-pointer ${
                    theme === item.type
                      ? "bg-slate-900 border-slate-900 text-white shadow-sm"
                      : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Identity block */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                {t.tweetDisplayName || "Display Name"}
              </label>
              <input
                type="text"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-amber-500 text-slate-800 text-sm transition"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                {t.tweetUsername || "Username Handle"}
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs text-slate-400 font-mono">@</span>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value.replace(/[^a-zA-Z0-9_]/g, ""))}
                  className="w-full h-10 pl-7 pr-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-amber-500 text-slate-800 text-sm transition font-mono"
                />
              </div>
            </div>
          </div>

          {/* Badge selection */}
          <div className="space-y-2">
            <span className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
              {t.tweetVerified || "Verified Status Badge"}
            </span>
            <div className="grid grid-cols-4 gap-2">
              {[
                { type: "none", label: t.tweetVerifiedNone || "None", color: "border-slate-200 text-slate-500" },
                { type: "blue", label: t.tweetVerifiedBlue || "Blue Verified", color: "border-blue-200 bg-blue-50 text-blue-600" },
                { type: "gold", label: t.tweetVerifiedGold || "Gold Affiliate", color: "border-amber-200 bg-amber-50 text-amber-600" },
                { type: "grey", label: t.tweetVerifiedGrey || "Grey Gov", color: "border-slate-200 bg-slate-150 text-slate-600" }
              ].map((badge) => (
                <button
                  key={badge.type}
                  onClick={() => setVerifiedType(badge.type as VerifiedType)}
                  type="button"
                  className={`py-1.5 px-2 text-[10px] sm:text-xs font-bold border rounded-lg text-center transition cursor-pointer ${
                    verifiedType === badge.type
                      ? "ring-2 ring-amber-500 border-amber-500"
                      : "bg-slate-50 hover:bg-slate-100"
                  }`}
                >
                  {badge.label}
                </button>
              ))}
            </div>
          </div>

          {/* Profile Picture upload */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
              {t.tweetAvatar || "Local Profile Photo (Max 2MB)"}
            </label>
            <div className="flex items-center space-x-3">
              <input
                type="file"
                ref={fileInputRef}
                accept="image/*"
                onChange={handleAvatarUpload}
                className="hidden"
                id="avatar-upload-file"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-600 border border-slate-200 text-xs font-bold rounded-xl flex items-center space-x-1.5 transition cursor-pointer"
              >
                <ImageIcon className="w-3.5 h-3.5" />
                <span>{t.tweetAvatarUpload || "Upload Avatar"}</span>
              </button>
              {avatarSrc && (
                <button
                  type="button"
                  onClick={clearAvatar}
                  className="text-xs text-rose-500 hover:underline cursor-pointer"
                >
                  {t.tweetAvatarRemove || "Clear Photo"}
                </button>
              )}
            </div>
            {imageUrlError && <p className="text-xs text-rose-500">{imageUrlError}</p>}
          </div>

          {/* Tweet Content textarea */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
              {t.tweetContent || "Tweet Text Content"}
            </label>
            <textarea
              value={tweetText}
              onChange={(e) => setTweetText(e.target.value)}
              placeholder={t.tweetContentPlaceholder || "What are you working on today?"}
              className="w-full h-24 px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500/10 focus:border-amber-500 outline-none text-slate-800 transition-all text-sm leading-relaxed"
              maxLength={280}
              id="tweet-maker-textarea"
            />
            <div className="flex justify-between items-center text-[10px] text-slate-400 font-mono">
              <span>{batch15.hyperlinksParsedAuto}</span>
              <span>{tweetText.length}/280 {t.characters || "chars"}</span>
            </div>
          </div>

          {/* Date Parameter */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
              {t.tweetDateTime || "Custom Post Date String"}
            </label>
            <input
              type="text"
              value={customDate}
              onChange={(e) => setCustomDate(e.target.value)}
              className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-xl focus:border-amber-500 outline-none text-slate-800 text-sm font-mono transition"
            />
          </div>

          {/* Metrics block */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
              {t.tweetMetrics || "Engagement Metrics"}
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              {[
                { label: t.tweetReplies || "Replies", val: replies, set: setReplies },
                { label: t.tweetReposts || "Reposts", val: reposts, set: setReposts },
                { label: t.tweetLikes || "Likes", val: likes, set: setLikes },
                { label: t.tweetBookmarks || "Bookmarks", val: bookmarks, set: setBookmarks },
                { label: t.tweetViews || "Views", val: views, set: setViews }
              ].map((metric) => (
                <div key={metric.label} className="space-y-1 bg-slate-50 border border-slate-200/50 p-2.5 rounded-xl text-center">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block truncate">
                    {metric.label}
                  </span>
                  <input
                    type="text"
                    value={metric.val}
                    onChange={(e) => metric.set(e.target.value)}
                    className="w-full text-center bg-transparent border-b border-transparent focus:border-amber-500 text-xs font-bold text-slate-800 outline-none font-mono py-0.5"
                  />
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right Output Column (Retina Card render & Download trigger) */}
        <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
          
          {/* Main Retinal visual card wrapper */}
          <div className="bg-slate-100 rounded-2xl border border-slate-200 p-6 md:p-8 flex items-center justify-center grow">
            <div 
              className={`w-full max-w-[500px] rounded-xl border p-6 space-y-4 shadow-lg transition-all ${themeClasses.wrapper}`}
              id="tweet-render-container"
            >
              {/* Profile Block */}
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-3">
                  
                  {/* Photo circle */}
                  <div className="relative shrink-0">
                    {avatarSrc ? (
                      <img
                        src={avatarSrc}
                        alt="User Tweet Avatar"
                        className="w-12 h-12 rounded-full object-cover border border-slate-200/[0.1]"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-orange-500 to-amber-500 flex items-center justify-center font-bold text-white text-lg">
                        ✨
                      </div>
                    )}
                  </div>

                  <div className="leading-tight">
                    <div className="font-bold text-sm tracking-tight flex items-center space-x-1.5 py-0.5">
                      <span>{displayName}</span>
                      {verifiedType !== "none" && (
                        <CheckCircle2 
                          className="w-4.5 h-4.5 shrink-0" 
                          style={{ 
                            fill: verifiedType === "blue" ? "#1d9bf0" : verifiedType === "gold" ? "#e7b416" : "#829aab",
                            color: "#ffffff"
                          }}
                        />
                      )}
                    </div>
                    <div className={`text-xs ${themeClasses.metaText}`}>@{username}</div>
                  </div>

                </div>

                {/* Simulated Twitter Logo vector */}
                <div className="w-5 h-5 opacity-40 shrink-0">
                  <svg viewBox="0 0 24 24" aria-hidden="true" className="w-full h-full fill-current">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"></path>
                  </svg>
                </div>
              </div>

              {/* Text content of post */}
              <p className="text-[15px] leading-relaxed break-words whitespace-pre-wrap select-all font-sans">
                {highlightedContent}
              </p>

              {/* Timestamp metadata */}
              <div className={`text-[12.5px] border-b pb-3 font-medium select-all ${themeClasses.metaText} ${themeClasses.divider}`}>
                {customDate}
              </div>

              {/* Engagement numbers display */}
              <div className={`flex flex-wrap text-xs gap-x-5 gap-y-2 font-bold border-b pb-3 select-all ${themeClasses.divider}`}>
                <div>
                  <span className="mr-1">{replies}</span>
                  <span className={`font-normal ${themeClasses.metaText}`}>{t.tweetReplies || "Replies"}</span>
                </div>
                <div>
                  <span className="mr-1">{reposts}</span>
                  <span className={`font-normal ${themeClasses.metaText}`}>{t.tweetReposts || "Reposts"}</span>
                </div>
                <div>
                  <span className="mr-1">{likes}</span>
                  <span className={`font-normal ${themeClasses.metaText}`}>{t.tweetLikes || "Likes"}</span>
                </div>
                <div>
                  <span className="mr-1">{bookmarks}</span>
                  <span className={`font-normal ${themeClasses.metaText}`}>{t.tweetBookmarks || "Bookmarks"}</span>
                </div>
              </div>

              {/* Footer action logs */}
              <div className={`flex items-center justify-between text-slate-400 px-1 pt-1 ${themeClasses.metaText}`}>
                <div className="flex items-center space-x-1 hover:text-blue-500 cursor-pointer"><MessageCircle className="w-4 h-4" /></div>
                <div className="flex items-center space-x-1 hover:text-emerald-500 cursor-pointer"><Repeat2 className="w-4 h-4" /></div>
                <div className="flex items-center space-x-1 hover:text-red-500 cursor-pointer"><Heart className="w-4 h-4" /></div>
                <div className="flex items-center space-x-1 hover:text-amber-500 cursor-pointer"><Bookmark className="w-4 h-4" /></div>
                <div className="flex items-center space-x-1.5 hover:text-slate-200 cursor-pointer">
                  <Eye className="w-4 h-4" />
                  <span className="text-[10px] font-mono">{views}</span>
                </div>
              </div>

            </div>
          </div>

          {/* Download trigger button */}
          <button
            type="button"
            onClick={downloadTweetImage}
            className="w-full h-12 bg-slate-900 hover:bg-black text-white font-bold rounded-2xl flex items-center justify-center space-x-2 shadow-md shadow-slate-900/10 hover:shadow-xl hover:shadow-slate-900/20 transition-all font-display cursor-pointer"
          >
            <Download className="w-5 h-5 animate-pulse" />
            <span>{batch9.downloadPostImage}</span>
          </button>

        </div>

      </div>
    </div>
  );
}
