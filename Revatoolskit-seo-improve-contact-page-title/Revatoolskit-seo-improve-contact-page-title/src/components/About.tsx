import { Sparkles, Code, CheckCircle, Zap, Eye, HelpCircle } from "lucide-react";

export default function About() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8 md:py-12" id="about-us-view">
      {/* Header section */}
      <div className="text-center mb-12 border-b border-slate-200/60 pb-8">
        <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold uppercase tracking-wider mb-4">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Our Mission & Vision</span>
        </span>
        <h1 className="text-3.5xl md:text-5xl font-display font-extrabold text-slate-900 tracking-tight mb-3">
          About RevaTools Kit
        </h1>
        <p className="text-slate-500 text-sm md:text-base max-w-2xl mx-auto">
          We build practical browser tools for code, data, documents, images, text, and everyday calculations. Many operations run directly in your browser.
        </p>
      </div>

      <div className="space-y-12">
        {/* Core Value Statement */}
        <section className="bg-white border border-slate-200/80 rounded-2xl p-6 md:p-8 shadow-xs">
          <h2 className="text-2xl font-bold font-display text-slate-950 mb-4 flex items-center gap-2">
            <span className="w-1.5 h-6 bg-amber-500 rounded-full"></span>
            Why RevaTools Kit Exists
          </h2>
          <div className="text-slate-600 space-y-4 text-sm sm:text-base leading-relaxed">
            <p>
              Routine tasks such as formatting JSON, converting files, editing images, or checking calculations should not require installing a separate desktop application. RevaTools Kit brings these utilities together in one website.
            </p>
            <p>
              <strong>RevaTools Kit</strong> was built to make these tasks easier to access. We focus on clear controls, readable results, and workflows that work well on common desktop and mobile browsers. 
            </p>
          </div>
        </section>

        {/* Pillars of RevaTools */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white border border-slate-200/80 rounded-xl p-6 shadow-xs">
            <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-100 mb-4 font-bold">
              <CheckCircle className="w-5 h-5" />
            </div>
            <h3 className="font-extrabold text-base text-slate-900 mb-2">Browser-Based Processing</h3>
            <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
              Many tools process text, files, and calculations directly in your browser. Some features may need network access or third-party services. Check the individual tool and our Privacy Policy for details about data handling, analytics, and advertising.
            </p>
          </div>

          <div className="bg-white border border-slate-200/80 rounded-xl p-6 shadow-xs">
            <div className="w-10 h-10 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center border border-amber-100 mb-4">
              <Zap className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-base text-slate-900 mb-2">Focused, Practical Workflows</h3>
            <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
              Each tool is designed around a specific task, with controls and output shown on the same page. Processing speed depends on the operation, your device, and the size of the input.
            </p>
          </div>

          <div className="bg-white border border-slate-200/80 rounded-xl p-6 shadow-xs">
            <div className="w-10 h-10 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center border border-indigo-100 mb-4">
              <Code className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-base text-slate-900 mb-2">Elegant Desktop-First UI</h3>
            <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
              A balanced design layout using soft neutral colors, generous negative spacing, and pixel-precise, readable typography. No bloated navigation tabs. Simple cards crafted to optimize utility.
            </p>
          </div>

          <div className="bg-white border border-slate-200/80 rounded-xl p-6 shadow-xs">
            <div className="w-10 h-10 rounded-lg bg-orange-50 text-orange-600 flex items-center justify-center border border-orange-100 mb-4">
              <Eye className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-base text-slate-900 mb-2">Free Access</h3>
            <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
              You can use the tools without creating an account. We may display advertising to help support hosting, maintenance, and new tool development.
            </p>
          </div>
        </section>

        {/* Our Approach to Sustainability and Transparency (Crucial truth statement) */}
        <section className="bg-slate-50 rounded-2xl p-6 md:p-8 border border-slate-200/60">
          <h3 className="text-xl font-bold font-display text-slate-900 mb-3 flex items-center gap-2">
            <span className="w-1.5 h-6 bg-amber-500 rounded-full"></span>
            Our Pledge for Genuine Transparency
          </h3>
          <p className="text-slate-600 text-sm leading-relaxed mb-4">
            We aim to describe how the website works clearly:
          </p>
          <ul className="list-disc pl-5 space-y-2 text-slate-600 text-sm">
            <li>
              <strong>Ad-Supported Sustainability</strong>: RevaTools Kit is free to use. Advertising and analytics, when enabled, may involve third-party providers described in our Privacy Policy.
            </li>
            <li>
              <strong>Strict Integrity</strong>: We avoid promising that every tool works offline or processes every type of input. Check the instructions and limitations shown on each tool page.
            </li>
            <li>
              <strong>Community Directed</strong>: If there are modules you want developed or specific bugs to address, reach out directly.
            </li>
          </ul>
        </section>

        {/* Contact Block */}
        <section className="bg-slate-950 text-white rounded-2xl p-6 md:p-8 flex flex-col md:flex-row gap-6 items-center justify-between">
          <div>
            <h3 className="text-lg font-bold font-display mb-1">Have Suggestions?</h3>
            <p className="text-xs text-slate-400 max-w-lg">
              We update the directory as tools improve and new utilities are added. Email us with feature requests, questions, or bug reports.
            </p>
          </div>
          <a
            href="mailto:contact@revatoolskit.com"
            className="px-5 py-2.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-sm rounded-xl transition-all shadow-md shadow-amber-500/10 shrink-0"
          >
            contact@revatoolskit.com
          </a>
        </section>
      </div>
    </div>
  );
}
