import React from "react";
import { FileText, ShieldAlert, BookOpen, Key, Bell, HelpCircle, Mail, AlertTriangle, Scale } from "lucide-react";

export default function TermsAndConditions() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8 md:py-12" id="terms-and-conditions-view">
      {/* Page Header */}
      <div className="text-center mb-12 border-b border-slate-200/65 pb-8">
        <div className="w-16 h-16 rounded-2xl bg-indigo-50 text-indigo-650 flex items-center justify-center mx-auto mb-4 border border-indigo-100">
          <Scale className="w-8 h-8" />
        </div>
        <h1 className="text-3.5xl md:text-5xl font-display font-extrabold text-slate-900 tracking-tight mb-3">
          Terms & Conditions
        </h1>
        <p className="text-slate-500 text-sm md:text-base max-w-2xl mx-auto">
          Last Updated: June 18, 2026. Please read these Terms and Conditions carefully before using RevaToolsKit.com.
        </p>
      </div>

      {/* Main Content */}
      <div className="prose prose-slate max-w-none space-y-8 text-slate-700 leading-relaxed">
        {/* Intro */}
        <div className="bg-gradient-to-r from-indigo-50/50 to-slate-50 border border-slate-200/60 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row gap-6 items-start">
          <div className="w-12 h-12 rounded-xl bg-indigo-600 text-white flex items-center justify-center shrink-0 mt-1 shadow-md">
            <BookOpen className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900 mb-2">Terms of Agreement</h2>
            <p className="text-sm text-slate-600">
              Welcome to <strong>RevaToolsKit.com</strong>. By accessing or using our websites, utilities, and browser-based tools, you agree to comply with and be bound by these Terms and Conditions. If you do not support these conditions, please discontinue using the website immediately.
            </p>
          </div>
        </div>

        {/* 1. Acceptance of Terms */}
        <section className="bg-white border border-slate-200/80 rounded-2xl p-6 md:p-8 shadow-xs">
          <h3 className="text-xl font-bold font-display text-slate-900 mb-4 flex items-center gap-2">
            <span className="w-1.5 h-6 bg-indigo-500 rounded-full"></span>
            1. Acceptance of Terms
          </h3>
          <p className="text-slate-600">
            By accessing and interacting with RevaToolsKit.com, you acknowledge that you have read, understood, and agreed to be legally bound by these Terms and Conditions and our Privacy Policy. If you do not agree to any part of these guidelines, you must cease using the applet.
          </p>
        </section>

        {/* 2. Description of Service */}
        <section className="bg-white border border-slate-200/80 rounded-2xl p-6 md:p-8 shadow-xs">
          <h3 className="text-xl font-bold font-display text-slate-900 mb-4 flex items-center gap-2">
            <span className="w-1.5 h-6 bg-emerald-500 rounded-full"></span>
            2. Description of Service
          </h3>
          <p className="text-slate-600 mb-3">
            RevaToolsKit provides completely free online visual widgets, tools, and utilities for developers, designers, students, bloggers, digital marketers, and general web users worldwide.
          </p>
          <p className="text-slate-600">
            The majority of our calculation, verification, format, and conversion services operate <strong>entirely within the user's web browser session</strong>. They are built for informational, productivity improvement, aesthetic customization, and general utility purposes.
          </p>
        </section>

        {/* 3. User Responsibilities */}
        <section className="bg-white border border-slate-200/80 rounded-2xl p-6 md:p-8 shadow-xs">
          <h3 className="text-xl font-bold font-display text-slate-900 mb-4 flex items-center gap-2">
            <span className="w-1.5 h-6 bg-amber-500 rounded-full"></span>
            3. User Responsibilities & Acceptable Use
          </h3>
          <p className="text-slate-600 mb-4">
            You agree to interact with RevaToolsKit.com solely for lawful, healthy, and intended purposes. You are strictly prohibited from:
          </p>
          <ul className="list-disc pl-5 space-y-2.5 text-slate-650 text-sm">
            <li>Using the calculations or formats to assist in any illegal, fraudulent, or hazardous activities.</li>
            <li>Attempting to disrupt, vandalize, overload, inject malicious SQL scripts, or compromise our web server integrity.</li>
            <li>Uploading or transferring malicious software, trojans, ransomware, or any harmful background loops.</li>
            <li>Using web scrapers, automated scripts, or extreme volume bots to excessively hit the platform and degrade resource speed for other users.</li>
          </ul>
        </section>

        {/* 4. Data Processing */}
        <section className="bg-white border border-slate-200/80 rounded-2xl p-6 md:p-8 shadow-xs">
          <h3 className="text-xl font-bold font-display text-slate-900 mb-4 flex items-center gap-2">
            <span className="w-1.5 h-6 bg-sky-500 rounded-full"></span>
            4. Browser-Side Data Processing
          </h3>
          <p className="text-slate-600 mb-3">
            Since our suite implements sandboxed processing:
          </p>
          <ul className="list-disc pl-5 space-y-2 text-slate-600 text-sm">
            <li>User files and uploaded images are never permanently backed up or saved on RevaToolsKit.com servers.</li>
            <li>Raw text and configuration variables are purged instantly once the active browser tab or iframe is closed or refreshed.</li>
            <li>Users remain fully and solely responsible for maintaining local offline backups of their primary source documents.</li>
          </ul>
          <p className="text-slate-600 text-sm mt-3">
            While we strive to deploy accurate calculators, you are advised to independently check any crucial outcomes (especially loan interests or budget profit margins) before executing final professional actions.
          </p>
        </section>

        {/* 5. No Warranty */}
        <section className="bg-white border border-slate-200/80 rounded-2xl p-6 md:p-8 shadow-xs">
          <h3 className="text-xl font-bold font-display text-slate-900 mb-4 flex items-center gap-2">
            <span className="w-1.5 h-6 bg-rose-500 rounded-full"></span>
            5. No Warranty ("As Is" Basis)
          </h3>
          <p className="text-slate-600 mb-3 font-semibold">
            All toolkits, assets, conversion algorithms, and information are served on an "as is" and "as available" basis.
          </p>
          <p className="text-slate-600 text-sm mb-3">
            To the furthest extent permitted by laws, we explicitly disclaim all representations and warranties concerning:
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-slate-550 text-xs font-mono">
            <li>The mathematical accuracy or error-free state of calculations.</li>
            <li>Constant network uptime, responsive speed, or total availability of services.</li>
            <li>The safety, compatibility, or fitting suitability for custom technical purposes.</li>
            <li>Complete safety from rare, undetected client-side browser errors.</li>
          </ul>
        </section>

        {/* 6. Limitation of Liability */}
        <section className="bg-white border border-slate-200/80 rounded-2xl p-6 md:p-8 shadow-xs">
          <h3 className="text-xl font-bold font-display text-slate-900 mb-4 flex items-center gap-2">
            <span className="w-1.5 h-6 bg-slate-900 rounded-full"></span>
            6. Limitation of Liability
          </h3>
          <p className="text-slate-600 text-sm leading-relaxed">
            To the maximum extent permitted by applicable jurisdiction law guidelines, RevaToolsKit.com (and its developers/owners) shall not be held liable for any direct, indirect, incidental, punitive, collateral, or consequential damages. This covers damages or losses resulting from system or tool downtime, business operational delays, missed profits, missing files, database corruptions, or mathematical inaccuracies in any generated file reports. The user carries full risk and responsibility when trusting calculations.
          </p>
        </section>

        {/* 7. Intellectual Property */}
        <section className="bg-white border border-slate-200/80 rounded-2xl p-6 md:p-8 shadow-xs">
          <h3 className="text-xl font-bold font-display text-slate-900 mb-4 flex items-center gap-2">
            <span className="w-1.5 h-6 bg-indigo-505 bg-indigo-500 rounded-full"></span>
            7. Intellectual Property & Branding
          </h3>
          <p className="text-slate-600">
            The brand names, styled interface designs, vector layouts, unique custom tools codebase, logo assets, and custom text pages remain the exclusive intellectual property of RevaToolsKit.com. Users are granted a free, non-exclusive license to use the tools for personal or corporate scenarios, but you are not allowed to scrape, reverse-engineer, duplicate, white-label, repackage, clone, or redistribute substantial modules of this platform without prior written authority.
          </p>
        </section>

        {/* 8. Third-Party Services & Links */}
        <section className="bg-white border border-slate-200/80 rounded-2xl p-6 md:p-8 shadow-xs">
          <h3 className="text-xl font-bold font-display text-slate-900 mb-4 flex items-center gap-2">
            <span className="w-1.5 h-6 bg-slate-700 rounded-full"></span>
            8. Third-Party Services
          </h3>
          <p className="text-slate-600">
            Occasionally, our pages link to outer resources, or rely on programmatic third-party analytics systems. RevaToolsKit holds no oversight over the operational methods, terms of service, policies, or target assets of these external domains.
          </p>
        </section>

        {/* 9. Advertisements */}
        <section className="bg-white border border-slate-200/80 rounded-2xl p-6 md:p-8 shadow-xs">
          <h3 className="text-xl font-bold font-display text-slate-900 mb-4 flex items-center gap-2">
            <span className="w-1.5 h-6 bg-amber-500 rounded-full"></span>
            9. Advertisements
          </h3>
          <p className="text-slate-600">
            RevaToolsKit may host ad spaces provided by third-party ad exchanges, including Google AdSense. These networks may inject cookies on user browsers to direct ad campaigns. Your interaction with target advertisements is governed entirely by the rules and specifications of those advertising partners.
          </p>
        </section>

        {/* 10. Service Availability */}
        <section className="bg-white border border-slate-200/80 rounded-2xl p-6 md:p-8 shadow-xs">
          <h3 className="text-xl font-bold font-display text-slate-900 mb-4 flex items-center gap-2">
            <span className="w-1.5 h-6 bg-emerald-500 rounded-full"></span>
            10. Service Availability & Modifications
          </h3>
          <p className="text-slate-600">
            We reserve the absolute right to expand, limit, modify, shut down, or adjust any calculator, visual preset, page configuration, or segment of the toolkit catalog at any moment without prior notice or warning details.
          </p>
        </section>

        {/* 11. Changes to These Terms */}
        <section className="bg-white border border-slate-200/80 rounded-2xl p-6 md:p-8 shadow-xs">
          <h3 className="text-xl font-bold font-display text-slate-900 mb-4 flex items-center gap-2">
            <span className="w-1.5 h-6 bg-indigo-500 rounded-full"></span>
            11. Changes to These Terms
          </h3>
          <p className="text-slate-600">
            We may publish updates to these Terms and Conditions on this page from time to time. Your continued interactions with the tools catalog or navigation of the domain space afterward qualifies as complete assent to the updated provisions.
          </p>
        </section>

        {/* 12. Terms Contact */}
        <section className="bg-slate-900 text-white rounded-2xl p-6 md:p-8 flex flex-col md:flex-row gap-6 items-center justify-between">
          <div>
            <h3 className="text-lg font-bold font-display mb-1 flex items-center gap-2">
              <Mail className="w-5 h-5 text-amber-500" />
              <span>General Terms Inquiries</span>
            </h3>
            <p className="text-xs text-slate-400 max-w-lg">
              For any clarification concerning our Terms and Conditions, platform boundaries, or white-label requests, please connect with us.
            </p>
          </div>
          <a
            href="mailto:contact@revatoolskit.com"
            className="px-5 py-2.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-sm rounded-xl transition-all shadow-md shrink-0"
          >
            contact@revatoolskit.com
          </a>
        </section>
      </div>
    </div>
  );
}
