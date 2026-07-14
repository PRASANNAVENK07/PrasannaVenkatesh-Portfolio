import React, { useState } from "react";
import { 
  Sparkles, Sliders, ShieldAlert, Trash2, Calendar, 
  Cpu, Layers, Award, Activity, Mail, Github, Linkedin, 
  MapPin, GraduationCap, ChevronRight, Menu, X, ArrowUpRight
} from "lucide-react";
import CanvasAnimation from "./components/CanvasAnimation";
import AIPlayground from "./components/AIPlayground";
import SkillsSection from "./components/SkillsSection";
import CertificatesSection from "./components/CertificatesSection";
import AcademicSection from "./components/AcademicSection";
import ContactSection from "./components/ContactSection";

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-background text-on-background font-sans relative overflow-x-hidden selection:bg-primary/20 selection:text-primary pb-16">
      
      {/* Neural Synapses Animated Background */}
      <div className="absolute inset-0 h-[1000px] pointer-events-none overflow-hidden z-0">
        <CanvasAnimation />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/80 to-background pointer-events-none" />
      </div>

      {/* Global Navigation Header */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-background/70 border-b border-outline-variant/10">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Visual Logo / Identity */}
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-2.5 group cursor-pointer text-left"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-surface-tint flex items-center justify-center text-on-primary font-bold text-sm shadow-[0_4px_12px_rgba(124,58,237,0.25)] group-hover:scale-105 transition-transform">
              PV
            </div>
            <div>
              <span className="block font-headline-md text-sm font-extrabold tracking-tight text-on-background">
                Prasanna Venkatesh V
              </span>
              <span className="block text-[10px] font-bold text-primary uppercase tracking-widest">
                AI & ML Engineer
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {[
              { label: "AI Playgrounds", id: "playgrounds" },
              { label: "Technical Capabilities", id: "capabilities" },
              { label: "Credentials", id: "credentials" },
              { label: "Education", id: "education" },
              { label: "Contact", id: "contact" }
            ].map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className="px-4 py-2 rounded-full font-label-md text-xs font-semibold text-on-surface-variant hover:text-primary hover:bg-primary/5 transition-all cursor-pointer"
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Mobile Navigation Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-on-background hover:text-primary transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <nav className="md:hidden bg-background border-b border-outline-variant/10 px-6 py-4 flex flex-col gap-2">
            {[
              { label: "AI Playgrounds", id: "playgrounds" },
              { label: "Technical Capabilities", id: "capabilities" },
              { label: "Credentials", id: "credentials" },
              { label: "Education", id: "education" },
              { label: "Contact", id: "contact" }
            ].map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className="w-full text-left py-3 px-4 rounded-xl font-label-md text-sm font-semibold text-on-surface-variant hover:text-primary hover:bg-primary/5 transition-all"
              >
                {link.label}
              </button>
            ))}
          </nav>
        )}
      </header>

      {/* Hero Presentation Canvas */}
      <section className="relative z-10 max-w-6xl mx-auto px-6 pt-16 md:pt-24 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Hero Pitch */}
          <div className="lg:col-span-7 flex flex-col gap-6 text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-xs font-bold text-primary w-max">
              <Sparkles size={12} className="animate-pulse" />
              Machine Learning & Computer Vision Practitioner
            </div>

            <h1 className="font-headline-md text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-on-background leading-[1.1] font-display">
              Synthesizing <span className="bg-gradient-to-r from-primary via-primary-container to-surface-tint bg-clip-text text-transparent">Robust Intelligence</span>
            </h1>

            <p className="text-on-surface-variant text-base md:text-lg leading-relaxed max-w-2xl font-medium">
              I am an Artificial Intelligence & Machine Learning engineering student dedicated to building highly interpretable, secure, and real-time neural solutions. My work bridges advanced deep learning architectures, explainable AI diagnostics (XAI), and IoT edge devices.
            </p>

            <div className="flex flex-wrap gap-4 mt-2">
              <button
                onClick={() => scrollToSection("playgrounds")}
                className="bg-primary hover:bg-primary-container text-on-primary px-6 py-3 rounded-xl font-label-md text-xs font-bold hover:shadow-[0_10px_20px_rgba(124,58,237,0.25)] transition-all flex items-center gap-2 cursor-pointer"
              >
                Explore AI Playgrounds
                <ChevronRight size={14} />
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="bg-white hover:bg-primary/5 text-on-background border border-outline-variant/30 px-6 py-3 rounded-xl font-label-md text-xs font-semibold transition-all flex items-center gap-2 cursor-pointer"
              >
                Connect With Me
                <ArrowUpRight size={14} />
              </button>
            </div>
          </div>

          {/* Quick Stats Bento Box */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            <div className="glass-card rounded-[2rem] p-6 border border-outline-variant/15 flex flex-col justify-between">
              <div className="p-2.5 rounded-xl bg-primary/10 text-primary w-max mb-4">
                <Cpu size={20} />
              </div>
              <div>
                <span className="block text-2xl font-bold text-on-background font-mono">10+</span>
                <span className="block text-[11px] font-bold text-on-surface-variant uppercase tracking-wider">AI/ML Projects</span>
              </div>
            </div>

            <div className="glass-card rounded-[2rem] p-6 border border-outline-variant/15 flex flex-col justify-between">
              <div className="p-2.5 rounded-xl bg-primary/10 text-primary w-max mb-4">
                <GraduationCap size={20} />
              </div>
              <div>
                <span className="block text-2xl font-bold text-on-background font-mono">9.24</span>
                <span className="block text-[11px] font-bold text-on-surface-variant uppercase tracking-wider">Cumulative CGPA</span>
              </div>
            </div>

            <div className="glass-card rounded-[2rem] p-6 border border-outline-variant/15 flex flex-col justify-between col-span-2">
              <div className="flex items-center gap-4 mb-3">
                <div className="p-2.5 rounded-xl bg-primary/10 text-primary w-max">
                  <MapPin size={20} />
                </div>
                <div>
                  <span className="block text-xs font-bold text-on-background">Location Status</span>
                  <span className="block text-[10px] font-semibold text-on-surface-variant">Tamil Nadu, India</span>
                </div>
              </div>
              <div className="border-t border-outline-variant/10 pt-3 flex justify-between items-center text-[10px] font-bold text-primary">
                <span>● UNIVERSITY ENROLLED</span>
                <span>OPEN FOR ROLES</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive AI Playgrounds Section */}
      <section id="playgrounds" className="relative z-10 max-w-6xl mx-auto px-6 py-16 scroll-mt-24">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="font-headline-md text-3xl md:text-4xl font-extrabold tracking-tight text-on-background font-display">
            Interactive AI Playgrounds
          </h2>
          <p className="text-on-surface-variant text-sm mt-3">
            Interact with live computational models directly. Inspect Explainable AI (XAI) feature importance, computer vision deepfake sweeps, smart sorting bins, and generate custom study schedules powered by Gemini.
          </p>
        </div>
        <AIPlayground />
      </section>

      {/* Capabilities Directory Section */}
      <section id="capabilities" className="relative z-10 max-w-6xl mx-auto px-6 py-16 scroll-mt-24">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="font-headline-md text-3xl md:text-4xl font-extrabold tracking-tight text-on-background font-display">
            Technical Capabilities
          </h2>
          <p className="text-on-surface-variant text-sm mt-3">
            A comprehensive, rigorous stack of mathematical models, libraries, languages, and hardware components used to deploy real-world artificial intelligence systems.
          </p>
        </div>
        <SkillsSection />
      </section>

      {/* Verified Credentials Section */}
      <section id="credentials" className="relative z-10 max-w-6xl mx-auto px-6 py-16 scroll-mt-24">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="font-headline-md text-3xl md:text-4xl font-extrabold tracking-tight text-on-background font-display">
            Credentials & Achievements
          </h2>
          <p className="text-on-surface-variant text-sm mt-3">
            Professional certifications, academic topper honors, hackathon achievements, and verified technical credentials demonstrating specialized expertise.
          </p>
        </div>
        <CertificatesSection />
      </section>

      {/* Academic Track Timeline Section */}
      <section id="education" className="relative z-10 max-w-4xl mx-auto px-6 py-16 scroll-mt-24">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="font-headline-md text-3xl md:text-4xl font-extrabold tracking-tight text-on-background font-display">
            Educational Journey
          </h2>
          <p className="text-on-surface-variant text-sm mt-3">
            Academic pathways, specialized courses, and scholastic achievements that have built a robust analytical foundation.
          </p>
        </div>
        <AcademicSection />
      </section>

      {/* Connection Section */}
      <section id="contact" className="relative z-10 max-w-6xl mx-auto px-6 py-16 scroll-mt-24">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="font-headline-md text-3xl md:text-4xl font-extrabold tracking-tight text-on-background font-display">
            Get In Touch
          </h2>
          <p className="text-on-surface-variant text-sm mt-3">
            Initiate conversations regarding software pipelines, research, internships, or machine learning engineering engagements.
          </p>
        </div>
        <ContactSection />
      </section>

      {/* Footer Design Sign-off */}
      <footer className="relative z-10 max-w-6xl mx-auto px-6 mt-12 pt-8 border-t border-outline-variant/10 text-center flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-semibold text-on-surface-variant">
        <div>
          <span>© {new Date().getFullYear()} Prasanna Venkatesh V. All Rights Reserved.</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5 bg-green-500/10 text-green-700 px-2.5 py-1 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
            Live Deployment Node
          </span>
          <span className="font-mono">UTC: {new Date().toISOString().slice(11,16)}</span>
        </div>
      </footer>
    </div>
  );
}
