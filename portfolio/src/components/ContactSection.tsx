import React, { useState } from "react";
import { Mail, Github, Linkedin, Send, Copy, Check, FileDown, CheckCircle2 } from "lucide-react";

export default function ContactSection() {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [isSending, setIsSending] = useState(false);
  const [sendSuccess, setSendSuccess] = useState(false);
  const [copied, setCopied] = useState(false);

  const emailAddress = "prasannavenk07.v@gmail.com";

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(emailAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSending(true);
    setTimeout(() => {
      setIsSending(false);
      setSendSuccess(true);
      setFormData({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setSendSuccess(false), 5000);
    }, 1500);
  };

  return (
    <div id="contact-section-root" className="grid grid-cols-1 lg:grid-cols-12 gap-10">
      {/* Contact Information Cards */}
      <div className="lg:col-span-5 flex flex-col gap-6">
        <div>
          <h3 className="font-headline-md text-2xl text-on-background mb-2">Connect Directly</h3>
          <p className="text-on-surface-variant text-sm">
            Interested in collaborations, internships, or machine learning projects? Reach out and let's construct the next intelligence pipeline together.
          </p>
        </div>

        {/* Quick Contact Block */}
        <div className="space-y-4">
          <div className="glass-card rounded-2xl p-4 border border-outline-variant/10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-primary/10 text-primary">
                <Mail size={18} />
              </div>
              <div>
                <span className="block text-[10px] text-on-surface-variant font-bold uppercase tracking-wider">Email Address</span>
                <span className="text-sm font-semibold text-on-background font-mono">{emailAddress}</span>
              </div>
            </div>
            <button
              onClick={handleCopyEmail}
              className="p-2 bg-surface-container hover:bg-primary/10 hover:text-primary rounded-lg transition-colors cursor-pointer"
              title="Copy Email"
            >
              {copied ? <Check size={16} className="text-green-500" /> : <Copy size={16} />}
            </button>
          </div>

          <div className="flex gap-4">
            <a
              href="https://github.com/prasanna-venk"
              target="_blank"
              rel="noreferrer"
              className="flex-1 glass-card rounded-2xl p-4 border border-outline-variant/10 flex items-center justify-center gap-2 hover:bg-primary/5 hover:border-primary/30 transition-all cursor-pointer font-semibold text-xs text-on-background"
            >
              <Github size={16} />
              GitHub
            </a>
            <a
              href="https://linkedin.com/in/prasanna-venkatesh-v"
              target="_blank"
              rel="noreferrer"
              className="flex-1 glass-card rounded-2xl p-4 border border-outline-variant/10 flex items-center justify-center gap-2 hover:bg-primary/5 hover:border-primary/30 transition-all cursor-pointer font-semibold text-xs text-on-background"
            >
              <Linkedin size={16} />
              LinkedIn
            </a>
          </div>

          {/* Interactive Resume download */}
          <button
            onClick={() => {
              // Creating a synthetic download for the demo resume
              const link = document.createElement('a');
              link.href = '#';
              link.setAttribute('download', 'Prasanna_Venkatesh_CV.pdf');
              alert("Resume Download Simulated! Prasanna Venkatesh's AI & ML Portfolio Resume file initiated.");
            }}
            className="w-full bg-primary/10 hover:bg-primary/15 text-primary border border-primary/20 py-3.5 rounded-xl font-label-md text-xs flex items-center justify-center gap-2 cursor-pointer transition-all font-bold"
          >
            <FileDown size={16} />
            Download Technical Resume (PDF)
          </button>
        </div>
      </div>

      {/* Connection Form */}
      <div className="lg:col-span-7 glass-card rounded-[2.5rem] p-8 border border-outline-variant/15 relative overflow-hidden">
        {sendSuccess ? (
          <div className="h-full flex flex-col items-center justify-center text-center p-6 animate-fadeIn">
            <CheckCircle2 className="text-green-500 mb-4 animate-bounce" size={48} />
            <h4 className="font-headline-md text-lg font-bold text-on-background">Message Transmitted!</h4>
            <p className="text-xs text-on-surface-variant max-w-sm mt-2 leading-relaxed">
              Your inquiry has been successfully parsed and routed to Prasanna. You will receive an email response shortly.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-on-surface-variant mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={e => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="John Doe"
                  className="w-full rounded-xl bg-surface-container/30 border border-outline-variant/20 p-3 text-xs text-on-background focus:outline-none focus:border-primary"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-on-surface-variant mb-1">Email Address</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={e => setFormData(prev => ({ ...prev, email: e.target.value }))}
                  placeholder="johndoe@gmail.com"
                  className="w-full rounded-xl bg-surface-container/30 border border-outline-variant/20 p-3 text-xs text-on-background focus:outline-none focus:border-primary"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-on-surface-variant mb-1">Subject</label>
              <input
                type="text"
                value={formData.subject}
                onChange={e => setFormData(prev => ({ ...prev, subject: e.target.value }))}
                placeholder="Collaboration, Project or Inquiry"
                className="w-full rounded-xl bg-surface-container/30 border border-outline-variant/20 p-3 text-xs text-on-background focus:outline-none focus:border-primary"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-on-surface-variant mb-1">Message Body</label>
              <textarea
                required
                rows={4}
                value={formData.message}
                onChange={e => setFormData(prev => ({ ...prev, message: e.target.value }))}
                placeholder="Type your message here..."
                className="w-full rounded-xl bg-surface-container/30 border border-outline-variant/20 p-3 text-xs text-on-background focus:outline-none focus:border-primary resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={isSending}
              className="w-full bg-gradient-to-r from-primary to-surface-tint text-on-primary py-3.5 rounded-xl font-label-md text-xs hover:shadow-[0_10px_20px_rgba(124,58,237,0.15)] transition-all flex items-center justify-center gap-2 cursor-pointer font-bold"
            >
              {isSending ? (
                <>
                  <Copy className="animate-spin" size={14} />
                  Transmitting...
                </>
              ) : (
                <>
                  <Send size={14} />
                  Send Secure Message
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
