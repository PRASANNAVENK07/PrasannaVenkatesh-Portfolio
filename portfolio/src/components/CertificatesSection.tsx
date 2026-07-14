import React, { useState } from "react";
import { Award, CheckCircle, ExternalLink, ShieldCheck, Trophy, Sparkles } from "lucide-react";

interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  verificationId?: string;
  category: 'award' | 'cloud' | 'ai';
  featured: boolean;
}

export default function CertificatesSection() {
  const [filter, setFilter] = useState<'all' | 'award' | 'cloud' | 'ai'>('all');

  const certificates: CertificateItem[] = [
    {
      id: "sih-winner",
      title: "Smart India Hackathon - First Prize Winner",
      issuer: "Ministry of Education, Govt of India",
      date: "Dec 2025",
      verificationId: "SIH-2025-ML-8924",
      category: "award",
      featured: true
    },
    {
      id: "dl-special",
      title: "Deep Learning Specialization",
      issuer: "DeepLearning.AI (Andrew Ng)",
      date: "Aug 2025",
      verificationId: "COURSERA-DL-9812A",
      category: "ai",
      featured: true
    },
    {
      id: "nptel-topper",
      title: "NPTEL National Topper (Top 1% Rank)",
      issuer: "IIT Kharagpur / SWAYAM",
      date: "May 2025",
      verificationId: "NPTEL25CS12M982",
      category: "award",
      featured: true
    },
    {
      id: "tf-dev",
      title: "TensorFlow Developer Professional Certificate",
      issuer: "Google / Coursera",
      date: "Jun 2025",
      verificationId: "COURSERA-TF-5481B",
      category: "ai",
      featured: false
    },
    {
      id: "gcp-ace",
      title: "Associate Cloud Engineer Certification Training",
      issuer: "Google Cloud Platform",
      date: "Oct 2025",
      verificationId: "GCP-ACE-9824C",
      category: "cloud",
      featured: false
    },
    {
      id: "university-merit",
      title: "Academic Merit Scholarship Winner",
      issuer: "Department of AI & ML, Technical University",
      date: "2024 - 2025",
      verificationId: "SCHOLAR-2024-912",
      category: "award",
      featured: false
    }
  ];

  const filteredCerts = filter === 'all' 
    ? certificates 
    : certificates.filter(c => c.category === filter);

  return (
    <div id="certificates-section-root" className="w-full">
      {/* Category Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
        <button
          onClick={() => setFilter('all')}
          className={`flex items-center gap-1.5 px-4 py-2 rounded-full font-label-md text-xs border transition-all ${
            filter === 'all'
              ? "bg-primary text-on-primary border-primary"
              : "bg-white text-on-surface-variant hover:text-primary border-outline-variant/30 hover:bg-primary/5"
          }`}
        >
          All Credentials
        </button>
        <button
          onClick={() => setFilter('award')}
          className={`flex items-center gap-1.5 px-4 py-2 rounded-full font-label-md text-xs border transition-all ${
            filter === 'award'
              ? "bg-primary text-on-primary border-primary"
              : "bg-white text-on-surface-variant hover:text-primary border-outline-variant/30 hover:bg-primary/5"
          }`}
        >
          <Trophy size={12} />
          Awards & Ranks
        </button>
        <button
          onClick={() => setFilter('ai')}
          className={`flex items-center gap-1.5 px-4 py-2 rounded-full font-label-md text-xs border transition-all ${
            filter === 'ai'
              ? "bg-primary text-on-primary border-primary"
              : "bg-white text-on-surface-variant hover:text-primary border-outline-variant/30 hover:bg-primary/5"
          }`}
        >
          <Sparkles size={12} />
          AI & ML Specs
        </button>
        <button
          onClick={() => setFilter('cloud')}
          className={`flex items-center gap-1.5 px-4 py-2 rounded-full font-label-md text-xs border transition-all ${
            filter === 'cloud'
              ? "bg-primary text-on-primary border-primary"
              : "bg-white text-on-surface-variant hover:text-primary border-outline-variant/30 hover:bg-primary/5"
          }`}
        >
          <ShieldCheck size={12} />
          Cloud Infrastructure
        </button>
      </div>

      {/* Credentials Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredCerts.map((cert) => (
          <div 
            key={cert.id}
            className={`p-6 rounded-[2rem] border transition-all duration-300 relative overflow-hidden ${
              cert.featured 
                ? "bg-gradient-to-br from-primary/[0.04] to-surface-tint/[0.02] border-primary/30 hover:border-primary/50" 
                : "bg-white border-outline-variant/20 hover:border-primary/30"
            }`}
          >
            {/* Visual Accent for featured certificates */}
            {cert.featured && (
              <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full -mr-8 -mt-8 flex items-center justify-center">
                <Trophy size={20} className="text-primary/40 mr-6 mt-6" />
              </div>
            )}

            <div className="flex items-start gap-4">
              <div className={`p-3 rounded-2xl flex items-center justify-center ${
                cert.featured ? "bg-primary/10 text-primary" : "bg-surface-container text-on-surface-variant"
              }`}>
                {cert.category === 'award' ? (
                  <Trophy size={24} />
                ) : cert.category === 'cloud' ? (
                  <ShieldCheck size={24} />
                ) : (
                  <Award size={24} />
                )}
              </div>

              <div className="flex-1 min-w-0">
                <h4 className="font-headline-md text-base font-bold text-on-background leading-snug">
                  {cert.title}
                </h4>
                <p className="text-xs font-semibold text-primary mt-1">{cert.issuer}</p>
                <p className="text-[10px] font-bold text-on-surface-variant mt-0.5">{cert.date}</p>

                {cert.verificationId && (
                  <div className="mt-4 flex items-center justify-between bg-surface-container/30 border border-outline-variant/10 px-3 py-1.5 rounded-xl">
                    <span className="font-mono text-[10px] font-bold text-on-surface-variant tracking-wider truncate">
                      ID: {cert.verificationId}
                    </span>
                    <span className="text-[9px] font-bold text-primary flex items-center gap-1">
                      <CheckCircle size={10} className="text-green-500" /> VERIFIED
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
