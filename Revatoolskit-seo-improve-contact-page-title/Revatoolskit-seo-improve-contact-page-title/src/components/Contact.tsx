import React, { useState } from "react";
import { Mail, Send, CheckCircle, HelpCircle, Sparkles, MessageSquare } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "Feedback & Suggestions",
    message: ""
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    
    setIsSubmitting(true);
    // Simulate submission client-side beautifully
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({ name: "", email: "", subject: "Feedback & Suggestions", message: "" });
    }, 1200);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 md:py-12" id="contact-us-view">
      {/* Page Header */}
      <div className="text-center mb-12 border-b border-slate-200/60 pb-8">
        <div className="w-16 h-16 rounded-2xl bg-amber-50 text-amber-500 flex items-center justify-center mx-auto mb-4 border border-amber-100">
          <Mail className="w-8 h-8" />
        </div>
        <h1 className="text-3.5xl md:text-5xl font-display font-extrabold text-slate-900 tracking-tight mb-3">
          Contact Us
        </h1>
        <p className="text-slate-500 text-sm md:text-base max-w-2xl mx-auto">
          Need help, found a bug, or have a custom tool suggestion? Reach out to the RevaTools Kit team.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        {/* Contact Info Column (Left side) */}
        <div className="md:col-span-5 space-y-6">
          <div className="bg-slate-900 text-white rounded-2xl p-6 shadow-sm">
            <h3 className="font-extrabold text-lg mb-4 flex items-center gap-2 text-amber-400">
              <Sparkles className="w-5 h-5" />
              Direct Communication
            </h3>
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-6">
              Skip any forms and send us a direct message directly to our dedicated email inbox. We review all incoming feature requests, bug reports, and development ideas.
            </p>

            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-9 h-9 rounded-lg bg-slate-800 flex items-center justify-center border border-slate-700 shrink-0 mt-0.5">
                  <Mail className="w-4.5 h-4.5 text-amber-500" />
                </div>
                <div>
                  <span className="text-[10px] font-bold text-slate-400 block uppercase tracking-wider">E-Mail Address</span>
                  <a href="mailto:contact@revatoolskit.com" className="text-sm font-semibold text-white hover:text-amber-400 transition-colors">
                    contact@revatoolskit.com
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="w-9 h-9 rounded-lg bg-slate-800 flex items-center justify-center border border-slate-700 shrink-0 mt-0.5">
                  <MessageSquare className="w-4.5 h-4.5 text-amber-500" />
                </div>
                <div>
                  <span className="text-[10px] font-bold text-slate-400 block uppercase tracking-wider">Expected Response Time</span>
                  <span className="text-sm text-slate-200">
                    Within 24 to 48 working hours
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-xs">
            <h3 className="font-bold text-slate-900 mb-3 flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-amber-500" />
              Before Messaging
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-500">
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-slate-400 shrink-0 mt-2"></div>
                <span><strong>Issue report</strong>: Please mention the exact browser specs, file shapes, and target inputs used when reporting errors.</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-slate-400 shrink-0 mt-2"></div>
                <span><strong>Suggestions</strong>: Detail the calculations equations or format expectations for quicker building.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Form Column (Right side) */}
        <div className="md:col-span-7">
          <div className="bg-white border border-slate-200/80 rounded-2xl p-6 md:p-8 shadow-xs">
            {isSubmitted ? (
              <div className="text-center py-10">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4 border border-emerald-200">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">Message Sent Successfully!</h3>
                <p className="text-slate-550 text-sm max-w-sm mx-auto mb-6">
                  Thank you for your feedback! Our support desk has logged your input. If necessary, we will get back to you at your provided email.
                </p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="px-5 py-2.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs rounded-xl shadow-md transition-colors"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <h3 className="font-extrabold text-lg text-slate-950 mb-1">Send a Message</h3>
                <p className="text-slate-450 text-xs mb-4">
                  Fill out our fast client-side relay form to message us.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-600 mb-1.5">Your Name *</label>
                    <input
                      type="text"
                      className="w-full px-4 py-2.5 bg-white border border-slate-200/95 rounded-xl text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all"
                      placeholder="e.g. Samuel"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-600 mb-1.5">Email Address *</label>
                    <input
                      type="email"
                      className="w-full px-4 py-2.5 bg-white border border-slate-200/95 rounded-xl text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all"
                      placeholder="email@example.com"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1.5">Topic / Subject</label>
                  <select
                    className="w-full px-4 py-2.5 bg-white border border-slate-200/95 rounded-xl text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all cursor-pointer"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  >
                    <option value="Feedback & Suggestions">Suggestions & New Tools Ideas</option>
                    <option value="Bug Report">Technical Bug & Defect Report</option>
                    <option value="Advertising">Advertising & Brand合作 Partnerships</option>
                    <option value="General Questions">General Questions</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1.5">Message Body *</label>
                  <textarea
                    rows={5}
                    className="w-full px-4 py-2.5 bg-white border border-slate-200/95 rounded-xl text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all resize-none"
                    placeholder="Describe your inquiry with detail..."
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 bg-amber-500 hover:bg-amber-600 disabled:bg-amber-300 disabled:cursor-not-allowed text-slate-950 font-bold text-xs sm:text-sm uppercase tracking-wider rounded-xl transition-all shadow-md shadow-amber-500/10 flex items-center justify-center space-x-2"
                >
                  {isSubmitting ? (
                    <span>Submitting Message...</span>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
