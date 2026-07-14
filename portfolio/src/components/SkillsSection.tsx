import React, { useState } from "react";
import { Cpu, BrainCircuit, Eye, Code, Layers, Sparkles, Filter } from "lucide-react";
import { SkillCategory } from "../types";

export default function SkillsSection() {
  const [activeFilter, setActiveFilter] = useState<string>("all");

  const categories: SkillCategory[] = [
    {
      id: "ai-ml",
      title: "Machine & Deep Learning",
      icon: "BrainCircuit",
      skills: ["TensorFlow", "PyTorch", "Scikit-Learn", "HuggingFace Transformers", "CNNs / RNNs", "LLM Fine-tuning", "Keras", "Model Quantization"]
    },
    {
      id: "xai",
      title: "Explainable AI (XAI)",
      icon: "Layers",
      skills: ["SHAP (SHapley Additive exPlanations)", "LIME", "Grad-CAM", "Saliency Mapping", "Feature Attribution", "Integrated Gradients"]
    },
    {
      id: "cv",
      title: "Computer Vision",
      icon: "Eye",
      skills: ["OpenCV", "YOLO v8 / v9", "Face Recognition", "Segment Anything (SAM)", "Image Segmentation", "Object Tracking", "Albumentations"]
    },
    {
      id: "languages",
      title: "Software & Core Stack",
      icon: "Code",
      skills: ["Python", "TypeScript", "React", "C++", "Express.js", "SQL & Databases", "Git & CI/CD", "NumPy & Pandas"]
    },
    {
      id: "iot",
      title: "IoT & Edge AI",
      icon: "Cpu",
      skills: ["Raspberry Pi", "Arduino", "ESP32 microcontrollers", "Edge Impulse", "MQTT protocol", "Serial Communication", "Sensor Integration"]
    }
  ];

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "BrainCircuit": return <BrainCircuit size={20} className="text-primary" />;
      case "Layers": return <Layers size={20} className="text-primary" />;
      case "Eye": return <Eye size={20} className="text-primary" />;
      case "Code": return <Code size={20} className="text-primary" />;
      case "Cpu": return <Cpu size={20} className="text-primary" />;
      default: return <Sparkles size={20} className="text-primary" />;
    }
  };

  const filteredCategories = activeFilter === "all" 
    ? categories 
    : categories.filter(cat => cat.id === activeFilter);

  return (
    <div id="skills-section-root" className="w-full">
      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
        <button
          onClick={() => setActiveFilter("all")}
          className={`flex items-center gap-1.5 px-4 py-2 rounded-full font-label-md text-xs border transition-all ${
            activeFilter === "all"
              ? "bg-primary text-on-primary border-primary"
              : "bg-white text-on-surface-variant hover:text-primary border-outline-variant/30 hover:bg-primary/5"
          }`}
        >
          <Filter size={12} />
          All Capabilities
        </button>
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveFilter(cat.id)}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-full font-label-md text-xs border transition-all ${
              activeFilter === cat.id
                ? "bg-primary text-on-primary border-primary"
                : "bg-white text-on-surface-variant hover:text-primary border-outline-variant/30 hover:bg-primary/5"
            }`}
          >
            {getIcon(cat.icon)}
            {cat.title}
          </button>
        ))}
      </div>

      {/* Grid of skill blocks */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCategories.map((cat) => (
          <div 
            key={cat.id}
            className="glass-card rounded-3xl p-6 border border-outline-variant/15 flex flex-col hover:border-primary/30 transition-all duration-300"
          >
            {/* Header */}
            <div className="flex items-center gap-3 border-b border-outline-variant/10 pb-4 mb-4">
              <div className="p-2.5 rounded-xl bg-primary/10 flex items-center justify-center">
                {getIcon(cat.icon)}
              </div>
              <h4 className="font-headline-md text-base font-bold text-on-background leading-tight">
                {cat.title}
              </h4>
            </div>

            {/* Skills checklist */}
            <div className="flex-1 flex flex-col justify-between">
              <div className="grid grid-cols-1 gap-2">
                {cat.skills.map((skill, index) => (
                  <div 
                    key={index}
                    className="flex items-center gap-2 text-xs text-on-surface-variant font-semibold py-1 hover:text-primary transition-colors cursor-default"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                    <span>{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
