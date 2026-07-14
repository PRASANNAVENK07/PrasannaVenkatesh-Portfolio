import React from "react";
import { GraduationCap, Calendar, Award, BookOpen } from "lucide-react";

interface TimelineItem {
  institution: string;
  degree: string;
  period: string;
  grade: string;
  courses: string[];
  achievements: string[];
}

export default function AcademicSection() {
  const items: TimelineItem[] = [
    {
      institution: "State Engineering University",
      degree: "Bachelor of Engineering (B.E.) in Artificial Intelligence & Machine Learning",
      period: "2022 - 2026",
      grade: "CGPA: 9.24 / 10.0 (Top 5% Merit)",
      courses: [
        "Deep Neural Networks", 
        "Explainable AI (XAI)", 
        "Computer Vision & NLP", 
        "IoT Systems & Embedded ML", 
        "Data Structures & Algorithms"
      ],
      achievements: [
        "Smart India Hackathon First Prize Winner (Conveyor Sorter Model)",
        "Department Merit Scholarship for outstanding grades",
        "Lead Researcher at Academic AI Student Chapter"
      ]
    },
    {
      institution: "Vidhya Mandir Higher Secondary Academy",
      degree: "Higher Secondary Certificate (Physics, Chemistry, Mathematics)",
      period: "2020 - 2022",
      grade: "Percentage: 96.8% (National Stream)",
      courses: [
        "Advanced Calculus & Geometry", 
        "Quantum Physics Foundations", 
        "Electromagnetic Wave Theory",
        "Computational Logic"
      ],
      achievements: [
        "National Physics Olympiad qualifier",
        "Ranked 1st in Inter-school science model competition"
      ]
    },
    {
      institution: "St. Thomas Matriculation School",
      degree: "Secondary School Leaving Certificate (Class X)",
      period: "2019 - 2020",
      grade: "Percentage: 98.2% (School Topper Rank)",
      courses: [
        "Foundational Algebra", 
        "Basic Physical Sciences", 
        "Biological Sciences", 
        "Computer Fundamentals"
      ],
      achievements: [
        "Awarded gold medallion for outstanding academic records",
        "Best Student Award in Extra-curricular Debates"
      ]
    }
  ];

  return (
    <div id="academic-section-root" className="w-full relative pl-4 md:pl-8 border-l-2 border-primary/20 space-y-12">
      {items.map((item, idx) => (
        <div key={idx} className="relative group">
          {/* Timeline Node Point */}
          <div className="absolute -left-[25px] md:-left-[41px] top-1.5 w-6 h-6 rounded-full bg-white border-4 border-primary flex items-center justify-center shadow-md group-hover:scale-110 transition-transform z-10">
            <GraduationCap size={10} className="text-primary" />
          </div>

          <div className="glass-card rounded-[2rem] p-6 md:p-8 border border-outline-variant/15 hover:border-primary/30 transition-all duration-300">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4">
              <div>
                <span className="text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full inline-flex items-center gap-1.5 mb-2.5">
                  <Calendar size={12} />
                  {item.period}
                </span>
                <h4 className="font-headline-md text-lg font-bold text-on-background">
                  {item.degree}
                </h4>
                <p className="text-xs font-bold text-on-surface-variant opacity-80 mt-1">{item.institution}</p>
              </div>
              <div className="flex-shrink-0 text-left md:text-right">
                <span className="font-mono text-xs font-black text-primary bg-primary/5 border border-primary/10 px-3 py-1.5 rounded-xl block w-max md:ml-auto">
                  {item.grade}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6 pt-4 border-t border-outline-variant/10">
              {/* Electives */}
              <div>
                <h5 className="font-bold text-xs text-on-surface-variant uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                  <BookOpen size={14} className="text-primary" /> Core Curricular Electives
                </h5>
                <div className="flex flex-wrap gap-1.5">
                  {item.courses.map((course, cIdx) => (
                    <span 
                      key={cIdx} 
                      className="text-[10px] font-bold text-on-surface-variant bg-surface-container/50 border border-outline-variant/10 px-2.5 py-1 rounded-lg"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>

              {/* Achievements */}
              <div>
                <h5 className="font-bold text-xs text-on-surface-variant uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                  <Award size={14} className="text-primary" /> Academic Distinctions
                </h5>
                <ul className="space-y-2">
                  {item.achievements.map((ach, aIdx) => (
                    <li key={aIdx} className="text-xs text-on-surface-variant flex items-start gap-1.5 font-medium">
                      <span className="text-primary mt-0.5">•</span>
                      <span>{ach}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
