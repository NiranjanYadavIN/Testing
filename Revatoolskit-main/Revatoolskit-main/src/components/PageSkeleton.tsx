export default function PageSkeleton() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans antialiased">
      {/* Sticky Top Header Skeleton */}
      <header className="sticky top-0 z-40 bg-white/95 border-b border-slate-200/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center shadow-md shadow-amber-500/10">
              <svg className="w-6 h-6 text-amber-500" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M16 2L28 9V23L16 30L4 23V9L16 2Z" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M12 10H18.5C21 10 21 14 18.5 14H12V22" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M15 14L20 22" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="16" cy="16" r="1.5" fill="#f59e0b" />
              </svg>
            </div>
            <div>
              <span className="font-display font-bold text-xl tracking-tight text-slate-900">
                RevaTools<span className="text-amber-500">Kit</span>
              </span>
              <p className="text-[10px] font-mono text-slate-400 tracking-wider -mt-0.5 uppercase">
                Free Browser Kits
              </p>
            </div>
          </div>
          <div className="w-24 h-9 bg-slate-100 rounded-lg animate-pulse" />
        </div>
      </header>

      {/* Main Workspace Area Skeleton */}
      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 w-full">
        {/* Title and Subtitle Skeleton */}
        <div className="max-w-3xl mx-auto text-center mb-8 space-y-3">
          <div className="h-10 bg-slate-200/80 rounded-xl w-3/4 mx-auto animate-pulse" />
          <div className="h-4 bg-slate-200/60 rounded-md w-1/2 mx-auto animate-pulse" />
        </div>

        {/* Primary Interactive Workspace Card Skeleton */}
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 md:p-10 mb-12 animate-pulse">
          <div className="flex items-center space-x-4 mb-6 pb-6 border-b border-slate-100">
            <div className="w-12 h-12 bg-amber-100/60 rounded-xl" />
            <div className="space-y-2 flex-1">
              <div className="h-5 bg-slate-200/80 rounded-md w-1/4" />
              <div className="h-3.5 bg-slate-200/50 rounded-md w-1/3" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="h-44 bg-slate-50 rounded-xl border border-slate-100 p-4 space-y-2">
              <div className="h-3 bg-slate-200/60 rounded w-1/3" />
              <div className="h-24 bg-slate-100/70 rounded-lg" />
            </div>
            <div className="h-44 bg-slate-50 rounded-xl border border-slate-100 p-4 space-y-2">
              <div className="h-3 bg-slate-200/60 rounded w-1/3" />
              <div className="h-24 bg-slate-100/70 rounded-lg" />
            </div>
          </div>

          <div className="flex items-center justify-between pt-2">
            <div className="h-10 bg-slate-200/70 rounded-xl w-32" />
            <div className="h-10 bg-amber-200/70 rounded-xl w-36" />
          </div>
        </div>

        {/* SEO Grid Skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-pulse">
          <div className="bg-white rounded-2xl border border-slate-200/70 p-6 h-40 space-y-3">
            <div className="w-8 h-8 bg-slate-100 rounded-lg" />
            <div className="h-4 bg-slate-200/70 rounded w-1/2" />
            <div className="h-3 bg-slate-200/50 rounded w-5/6" />
          </div>
          <div className="bg-white rounded-2xl border border-slate-200/70 p-6 h-40 space-y-3">
            <div className="w-8 h-8 bg-slate-100 rounded-lg" />
            <div className="h-4 bg-slate-200/70 rounded w-1/2" />
            <div className="h-3 bg-slate-200/50 rounded w-5/6" />
          </div>
          <div className="bg-white rounded-2xl border border-slate-200/70 p-6 h-40 space-y-3">
            <div className="w-8 h-8 bg-slate-100 rounded-lg" />
            <div className="h-4 bg-slate-200/70 rounded w-1/2" />
            <div className="h-3 bg-slate-200/50 rounded w-5/6" />
          </div>
        </div>
      </main>
    </div>
  );
}
