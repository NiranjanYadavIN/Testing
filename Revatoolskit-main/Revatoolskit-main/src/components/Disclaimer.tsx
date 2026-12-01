import React from "react";
import { Info, AlertTriangle, ShieldCheck, HelpCircle, Mail, Scale, DollarSign, Activity, FileText } from "lucide-react";

export default function Disclaimer() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8 md:py-12" id="disclaimer-view">
      {/* Page Header */}
      <div className="text-center mb-12 border-b border-slate-200/65 pb-8">
        <div className="w-16 h-16 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center mx-auto mb-4 border border-amber-100">
          <AlertTriangle className="w-8 h-8" />
        </div>
        <h1 className="text-3.5xl md:text-5xl font-display font-extrabold text-slate-900 tracking-tight mb-3">
          Disclaimer
        </h1>
        <p className="text-slate-500 text-sm md:text-base max-w-2xl mx-auto">
          Last Updated: June 28, 2026. Please read this Disclaimer carefully to understand the terms of use for RevaToolsKit.com.
        </p>
      </div>

      {/* Main Content */}
      <div className="prose prose-slate max-w-none space-y-8 text-slate-700 leading-relaxed">
        {/* Intro Banner */}
        <div className="bg-gradient-to-r from-amber-50/50 to-slate-50 border border-amber-200/40 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row gap-6 items-start">
          <div className="w-12 h-12 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center shrink-0 mt-1 shadow-md font-bold">
            <Info className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900 mb-2">General Information & Use Notice</h2>
            <p className="text-sm text-slate-600">
              The information, calculators, encoders, and utilities provided on <strong>RevaToolsKit.com</strong> are for general informational, educational, and personal productivity purposes only. By accessing or using our platform, you acknowledge and agree to the terms outlined in this Disclaimer.
            </p>
          </div>
        </div>

        {/* 1. Accuracy & "As-Is" Clause */}
        <section className="bg-white border border-slate-200/80 rounded-2xl p-6 md:p-8 shadow-xs">
          <h3 className="text-xl font-bold font-display text-slate-900 mb-4 flex items-center gap-2">
            <span className="w-1.5 h-6 bg-indigo-500 rounded-full"></span>
            1. Accuracy of Content and Tools
          </h3>
          <p className="text-slate-600 mb-3">
            While we strive to ensure that all tools, calculators, and converters on this website are accurate, stable, and up-to-date, RevaToolsKit.com makes no warranties, express or implied, about the absolute completeness, reliability, precision, or suitability of the outputs.
          </p>
          <p className="text-slate-600">
            The outputs produced by client-side converters, formatting tools, encoders, and generators are entirely based on user input. We do not inspect, edit, or double-check user data, and we cannot guarantee that every calculation is free of technical glitches, mathematical edge-case errors, or rounding anomalies.
          </p>
        </section>

        {/* Developer, Code & Security Tools Disclaimer */}
        <section className="bg-white border border-slate-200/80 rounded-2xl p-6 md:p-8 shadow-xs">
          <h3 className="text-xl font-bold font-display text-slate-900 mb-4 flex items-center gap-2">
            <span className="w-1.5 h-6 bg-blue-500 rounded-full"></span>
            2. Developer Utilities, Code and Encryption Tools
          </h3>
          <p className="text-slate-600 mb-3">
            Our platform features tools for code and developer tasks, such as <strong>JSON/HTML/CSS formatters</strong>, <strong>JavaScript minifiers</strong>, <strong>Base64 encoders/decoders</strong>, <strong>MD5/SHA hash generators</strong>, <strong>JWT decoders</strong>, and <strong>regex testers</strong>.
          </p>
          <p className="text-slate-600">
            All code processing, parsing, minification, and cryptographic hashing occurs entirely client-side inside your own browser window. These tools are provided as general developer aids. We do not assume liability for any compilation failures, security gaps caused by in-browser key generations, or formatting inaccuracies when deploying generated outputs to live staging or production web servers.
          </p>
        </section>

        {/* Document, Image & Vector Media Processing */}
        <section className="bg-white border border-slate-200/80 rounded-2xl p-6 md:p-8 shadow-xs">
          <h3 className="text-xl font-bold font-display text-slate-900 mb-4 flex items-center gap-2">
            <span className="w-1.5 h-6 bg-purple-500 rounded-full"></span>
            3. Document, Image, and SVG Media Processing
          </h3>
          <p className="text-slate-600 mb-3">
            Our catalog includes high-performance document tools (e.g., <strong>PDF Merger</strong>, <strong>PDF Splitter</strong>, <strong>PDF Compressor</strong>, and <strong>Image to PDF converters</strong>) and image/vector graphics editors (e.g., <strong>Image Compressor</strong>, <strong>WebP Converter</strong>, <strong>SVG Sprite Generator</strong>, and <strong>SVG Optimizer</strong>).
          </p>
          <p className="text-slate-600">
            These operations run locally within your web browser using custom third-party open-source engines (such as <code className="bg-slate-100 px-1 py-0.5 rounded font-mono text-xs">pdf-lib</code>, <code className="bg-slate-100 px-1 py-0.5 rounded font-mono text-xs">html2canvas</code>, and <code className="bg-slate-100 px-1 py-0.5 rounded font-mono text-xs">jsPDF</code>). We cannot guarantee that document integrity, original pixel depths, EXIF metadata purges, or design grids will remain perfectly unmodified during batch processing, scaling, or password-locking.
          </p>
        </section>

        {/* 2. Financial & Investment Calculations Disclaimer */}
        <section className="bg-white border border-slate-200/80 rounded-2xl p-6 md:p-8 shadow-xs">
          <h3 className="text-xl font-bold font-display text-slate-900 mb-4 flex items-center gap-2">
            <span className="w-1.5 h-6 bg-emerald-500 rounded-full"></span>
            4. Financial and Investment Calculations
          </h3>
          <p className="text-slate-600 mb-3">
            Our suite includes financial calculators such as the <strong>SIP Calculator</strong>, <strong>EMI Calculator</strong>, <strong>Loan Calculator</strong>, <strong>GST Calculator</strong>, <strong>Profit & Loss Calculator</strong>, and <strong>Discount Calculator</strong>.
          </p>
          <p className="text-slate-600 mb-3">
            <strong>These calculators are designed to provide estimated approximations only.</strong> They use standard generalized compounding, interest, or discount formulas and should not be used as the sole basis for real-world financial commitments, banking applications, investment decisions, or legally binding contracts.
          </p>
          <p className="text-slate-600 text-sm italic bg-emerald-50/50 border border-emerald-100 p-3.5 rounded-xl">
            We strongly advise users to consult with qualified financial advisors, certified public accountants (CPAs), or authoritative bank operators to obtain exact, legally compliant figures before signing loan files, buying mutual funds, or executing business transactions.
          </p>
        </section>

        {/* 5. Health & Fitness Calculations Disclaimer */}
        <section className="bg-white border border-slate-200/80 rounded-2xl p-6 md:p-8 shadow-xs">
          <h3 className="text-xl font-bold font-display text-slate-900 mb-4 flex items-center gap-2">
            <span className="w-1.5 h-6 bg-pink-500 rounded-full"></span>
            5. Health, Wellness, & BMI Metrics
          </h3>
          <p className="text-slate-600 mb-3">
            The <strong>BMI (Body Mass Index) Calculator</strong> and health-related tools are built to offer basic mathematical ratio evaluations based on height and weight inputs.
          </p>
          <p className="text-slate-600">
            These metrics do not take into account muscular distribution, bone density, body water content, pregnancy, or other complex physical factors. Calculations on this site are <strong>never a substitute for professional medical advice, clinical diagnosis, or customized diet plans</strong>. Please always consult with a doctor or certified healthcare practitioner regarding personal medical decisions.
          </p>
        </section>

        {/* 6. Google AdSense & Third-Party Advertising Disclaimer */}
        <section className="bg-white border border-slate-200/80 rounded-2xl p-6 md:p-8 shadow-xs">
          <h3 className="text-xl font-bold font-display text-slate-900 mb-4 flex items-center gap-2">
            <span className="w-1.5 h-6 bg-amber-500 rounded-full"></span>
            6. Advertisements and External Links
          </h3>
          <p className="text-slate-600 mb-3">
            To keep our utility catalog 100% free for everyone, RevaToolsKit.com displays digital advertisements. We serve high-quality advertisements via programmatic networks, including <strong>Google AdSense</strong>.
          </p>
          <p className="text-slate-600 mb-3">
            Ad networks use double-click cookies and user-interest tags to display relevant, secure promotions on our site. RevaToolsKit.com does not explicitly endorse, guarantee, or take responsibility for the claims, services, products, or safety of the offers shown in these third-party ads.
          </p>
          <p className="text-slate-600">
            Our web pages may also contain outward hyperlinks directing you to external websites. We have no control over the privacy guidelines, script safety, or content changes of those destination domains. Clicking external links is done at your own discretion.
          </p>
        </section>

        {/* 7. Limitation of Liability */}
        <section className="bg-white border border-slate-200/80 rounded-2xl p-6 md:p-8 shadow-xs">
          <h3 className="text-xl font-bold font-display text-slate-900 mb-4 flex items-center gap-2">
            <span className="w-1.5 h-6 bg-rose-500 rounded-full"></span>
            7. Limitation of Liability
          </h3>
          <p className="text-slate-600">
            In no event shall RevaToolsKit.com, its team members, authors, or affiliates be liable for any direct, indirect, incidental, consequential, special, or exemplary damages, losses, or expenses arising from your use of, or inability to use, our web tools. This includes but is not limited to data translation errors, system down-times, inaccurate estimations, browser crashes, or reliance on information found on our platform.
          </p>
        </section>

        {/* 6. Consent & Contact */}
        <div className="bg-slate-900 text-white rounded-2xl p-6 md:p-8 space-y-4">
          <h4 className="text-lg font-bold font-display flex items-center gap-2 text-amber-400">
            <ShieldCheck className="w-5 h-5" />
            Your Consent & Acknowledgement
          </h4>
          <p className="text-slate-300 text-sm leading-relaxed">
            By utilizing RevaToolsKit.com and its suite of browser utilities, you hereby consent to this Disclaimer and agree to its terms. If you require further clarification, want to suggest updates, or have questions regarding this notice, please reach out to us:
          </p>
          <div className="flex flex-col sm:flex-row gap-4 pt-2">
            <a
              href="mailto:contact@revatoolskit.com"
              className="inline-flex items-center gap-2 text-xs font-bold bg-white/10 hover:bg-white/15 text-white py-2 px-4 rounded-xl border border-white/10 transition-all cursor-pointer w-fit"
            >
              <Mail className="w-4 h-4" />
              contact@revatoolskit.com
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
