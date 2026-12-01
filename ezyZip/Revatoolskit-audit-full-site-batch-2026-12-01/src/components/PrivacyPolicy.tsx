import React from "react";
import { Shield, Eye, Lock, FileText, Globe, Key, AlertTriangle, Users, Info, Mail } from "lucide-react";

export default function PrivacyPolicy() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8 md:py-12" id="privacy-policy-view">
      {/* Page Header */}
      <div className="text-center mb-12 border-b border-slate-200/65 pb-8">
        <div className="w-16 h-16 rounded-2xl bg-amber-50 text-amber-500 flex items-center justify-center mx-auto mb-4 border border-amber-100">
          <Shield className="w-8 h-8" />
        </div>
        <h1 className="text-3.5xl md:text-5xl font-display font-extrabold text-slate-900 tracking-tight mb-3">
          Privacy Policy
        </h1>
        <p className="text-slate-500 text-sm md:text-base max-w-2xl mx-auto">
          Last Updated: June 18, 2026. This Privacy Policy details how RevaToolsKit.com collects, processes, and protects your information.
        </p>
      </div>

      {/* Main Content */}
      <div className="prose prose-slate max-w-none space-y-8 text-slate-700 leading-relaxed">
        {/* Intro */}
        <div className="bg-gradient-to-r from-indigo-50/50 to-amber-50/50 border border-slate-200/60 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row gap-6 items-start">
          <div className="w-12 h-12 rounded-xl bg-indigo-600 text-white flex items-center justify-center shrink-0 mt-1 shadow-md">
            <Info className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900 mb-2">Introduction</h2>
            <p className="text-sm text-slate-600">
              Welcome to <strong>RevaToolsKit.com</strong>. Your privacy is critically important to us. This Privacy Policy explains how we collect, use, and protect information when you access or use our website and free online tools.
            </p>
          </div>
        </div>

        {/* 1. Information We Collect */}
        <section className="bg-white border border-slate-200/80 rounded-2xl p-6 md:p-8 shadow-xs">
          <h3 className="text-xl font-bold font-display text-slate-900 mb-4 flex items-center gap-2">
            <span className="w-1.5 h-6 bg-amber-500 rounded-full"></span>
            1. Information We Collect
          </h3>
          <p className="text-slate-600 mb-4">
            Many RevaTools Kit tools process inputs directly in your browser. Some features may connect to external providers to retrieve or process information. When a tool uses an external service, its page should explain the connection and the data involved. Website hosting and security services may also process technical information such as IP address, browser type, and request time.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-150">
              <span className="font-bold text-slate-800 text-sm block mb-1">Device & Connection Details</span>
              <ul className="list-disc pl-5 mt-2 space-y-1 text-slate-500 text-xs font-medium">
                <li>Internet Protocol (IP) address</li>
                <li>Browser type and version</li>
                <li>Device information & operating system</li>
              </ul>
            </div>
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-150">
              <span className="font-bold text-slate-800 text-sm block mb-1">Interaction Metadata</span>
              <ul className="list-disc pl-5 mt-2 space-y-1 text-slate-500 text-xs font-medium">
                <li>Pages visited & navigation routes</li>
                <li>Referring website URL</li>
                <li>Date and time of access</li>
              </ul>
            </div>
          </div>
          <p className="text-xs text-slate-450 mt-4 font-mono">
            * This standard metadata helps us maintain system integrity, diagnose loading errors, and optimize website speed and security.
          </p>
        </section>

        {/* 2. How Our Tools Process Data */}
        <section className="bg-white border border-slate-200/80 rounded-2xl p-6 md:p-8 shadow-xs">
          <h3 className="text-xl font-bold font-display text-slate-900 mb-4 flex items-center gap-2">
            <span className="w-1.5 h-6 bg-indigo-500 rounded-full"></span>
            2. How Our Tools Process Data
          </h3>
          <p className="text-slate-600 mb-4">
            Data processing depends on the tool. Tools that work locally process their inputs in your browser. A tool that connects to an external provider may send the information needed for that feature to the provider.
          </p>
          <ul className="list-disc pl-5 space-y-2 text-slate-600 text-sm">
            <li>
              <strong>Local tools</strong>: Files and text used by a tool that operates locally stay in your browser session and are not uploaded by that tool.
            </li>
            <li>
              <strong>Browser processing</strong>: For local tools, calculations, parsing, validation, and conversion run in your browser.
            </li>
            <li>
              <strong>External services</strong>: If a feature sends data to an external provider, that provider may process it under its own terms and privacy policy. Review the relevant tool page before using it.
            </li>
          </ul>
          <div className="mt-4 p-3.5 bg-yellow-50 border border-yellow-200/70 rounded-xl text-yellow-800 text-xs font-semibold flex items-start gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>Note: Processing methods differ between tools. Do not enter passwords, private keys, confidential documents, or other sensitive information unless you have checked where that tool sends and processes its data.</span>
          </div>
        </section>

        {/* 3. Cookies and Local Storage */}
        <section className="bg-white border border-slate-200/80 rounded-2xl p-6 md:p-8 shadow-xs">
          <h3 className="text-xl font-bold font-display text-slate-900 mb-4 flex items-center gap-2">
            <span className="w-1.5 h-6 bg-slate-800 rounded-full"></span>
            3. Cookies and Local Storage
          </h3>
          <p className="text-slate-600 mb-3">
            RevaToolsKit may use lightweight browser cookies and standard web local storage to:
          </p>
          <ul className="list-disc pl-5 space-y-2 text-slate-600 text-sm">
            <li>Remember customized preferences (such as selected theme profiles or default variables).</li>
            <li>Improve website loading parameters and tool operational state continuity.</li>
            <li>Refine general platform navigation paths and analyze layout quality.</li>
            <li>Prioritize fast, smooth caching for return visitors.</li>
          </ul>
          <p className="text-slate-600 text-sm mt-3">
            You can modify, decline, or delete cookies at any time through your personal browser's settings panels.
          </p>
        </section>

        {/* 4. Analytics */}
        <section className="bg-white border border-slate-200/80 rounded-2xl p-6 md:p-8 shadow-xs">
          <h3 className="text-xl font-bold font-display text-slate-900 mb-4 flex items-center gap-2">
            <span className="w-1.5 h-6 bg-indigo-500 rounded-full"></span>
            4. Analytics
          </h3>
          <p className="text-slate-600 mb-3">
            If analytics services are enabled, they may be used to understand site performance and general usage. Depending on the provider and configuration, they may process information such as:
          </p>
          <ul className="list-disc pl-5 space-y-2 text-slate-600 text-sm font-semibold">
            <li>Specific tool page counts and overall user session durations.</li>
            <li>Active device classifications (desktop, mobile, tablet browser types).</li>
            <li>Broad geographic coordinates (country or state levels).</li>
          </ul>
          <p className="text-slate-500 text-xs mt-3">
            Analytics providers may process technical identifiers and usage data under their own privacy terms. Do not assume analytics data is fully anonymous.
          </p>
        </section>

        {/* 5. Advertising */}
        <section className="bg-white border border-slate-200/80 rounded-2xl p-6 md:p-8 shadow-xs">
          <h3 className="text-xl font-bold font-display text-slate-900 mb-4 flex items-center gap-2">
            <span className="w-1.5 h-6 bg-rose-500 rounded-full"></span>
            5. Advertising & Monetization
          </h3>
          <p className="text-slate-600 mb-3">
            We may display advertisements through trusted third-party advertising services, including Google AdSense.
          </p>
          <div className="space-y-3 text-slate-600 text-sm">
            <p>
              Depending on the provider, consent choices, and ad settings, advertising services may use cookies or device signals to measure ads and personalize them.
            </p>
            <p>
              Users can easily manage dynamic interest boundaries or opt out of personalized AdSense campaign configurations. Review modifications or block details by visiting your official <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer" className="text-indigo-650 hover:underline font-bold font-mono">Google Ads Settings</a> at any time.
            </p>
          </div>
        </section>

        {/* 6. Third-Party Services */}
        <section className="bg-white border border-slate-200/80 rounded-2xl p-6 md:p-8 shadow-xs">
          <h3 className="text-xl font-bold font-display text-slate-900 mb-4 flex items-center gap-2">
            <span className="w-1.5 h-6 bg-amber-500 rounded-full"></span>
            6. Third-Party Services
          </h3>
          <p className="text-slate-600">
            Some tools may connect to external services in addition to linking to outside websites. Those providers operate under their own privacy policies and terms. RevaTools Kit does not control how an external provider handles data after it receives a request. Check the relevant tool page and provider policy before sending information.
          </p>
        </section>

        {/* 7. Data Security */}
        <section className="bg-white border border-slate-200/80 rounded-2xl p-6 md:p-8 shadow-xs">
          <h3 className="text-xl font-bold font-display text-slate-900 mb-4 flex items-center gap-2">
            <span className="w-1.5 h-6 bg-indigo-500 rounded-full"></span>
            7. Data Security
          </h3>
          <p className="text-slate-600">
            We adopt strong industry-standard web measures and transport encryptions (HTTPS/SSL) to protect RevaToolsKit. However, please remember that no web data channel is perfectly unbreakable. We cannot guarantee mathematical security over all digital traffic flowing across the wider internet.
          </p>
        </section>

        {/* 8. Children's Privacy */}
        <section className="bg-white border border-slate-200/80 rounded-2xl p-6 md:p-8 shadow-xs">
          <h3 className="text-xl font-bold font-display text-slate-900 mb-4 flex items-center gap-2">
            <span className="w-1.5 h-6 bg-slate-900 rounded-full"></span>
            8. Children's Privacy
          </h3>
          <p className="text-slate-600">
            RevaToolsKit services are not designated for or targeted toward young children under the age of 13. We do not deliberately acquire, solicit, or register personal identifiers from children. If any child data occurs, please drop us an inquiry and we will purge the corresponding entry immediately.
          </p>
        </section>

        {/* 9. Changes to This Privacy Policy */}
        <section className="bg-white border border-slate-200/80 rounded-2xl p-6 md:p-8 shadow-xs">
          <h3 className="text-xl font-bold font-display text-slate-900 mb-4 flex items-center gap-2">
            <span className="w-1.5 h-6 bg-blue-500 rounded-full"></span>
            9. Changes to This Privacy Policy
          </h3>
          <p className="text-slate-600">
            We reserve the right to modify, adjust, or completely rewrite details of this Privacy Policy at our discretion to align with modern browser regulations or security updates. Registered revisions are published immediately on this screen with a revised "Last Updated" timestamp header at the top of this page.
          </p>
        </section>

        {/* 10. Contact Us */}
        <section className="bg-slate-900 text-white rounded-2xl p-6 md:p-8 flex flex-col md:flex-row gap-6 items-center justify-between">
          <div>
            <h3 className="text-lg font-bold font-display mb-1 flex items-center gap-2">
              <Mail className="w-5 h-5 text-amber-500" />
              <span>Contact Our Privacy Desk</span>
            </h3>
            <p className="text-xs text-slate-400 max-w-lg">
              Have questions or feedback regarding local sandbox variables, analytics structures, or cookie settings? Reach out to us.
            </p>
          </div>
          <a
            href="mailto:contact@revatoolskit.com"
            className="px-5 py-2.5 bg-amber-550 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-sm rounded-xl transition-all shadow-md shrink-0"
          >
            contact@revatoolskit.com
          </a>
        </section>
      </div>
    </div>
  );
}
