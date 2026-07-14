import React, { useState, useRef } from "react";
import { 
  Sparkles, Sliders, ShieldAlert, CheckCircle2, Trash2, 
  Play, Calendar, Cpu, Layers, AlertCircle, Check, Loader2, 
  Activity, ArrowRight, BrainCircuit, RefreshCw, Send, CheckSquare
} from "lucide-react";
import { StudyPlan } from "../types";

export default function AIPlayground() {
  const [activeTab, setActiveTab] = useState<'loan' | 'deepfake' | 'waste' | 'planner'>('loan');

  // --- PLAYGROUND 1: Explainable AI Loan Approval System ---
  const [loanIncome, setLoanIncome] = useState<number>(75); // in $k
  const [loanCredit, setLoanCredit] = useState<number>(680);
  const [loanDti, setLoanDti] = useState<number>(28); // %
  const [loanAmount, setLoanAmount] = useState<number>(150); // in $k
  const [loanEmployed, setLoanEmployed] = useState<string>("employed");
  const [loanResult, setLoanResult] = useState<any | null>(null);
  const [isLoanAnalyzing, setIsLoanAnalyzing] = useState<boolean>(false);

  const runLoanAnalysis = () => {
    setIsLoanAnalyzing(true);
    setLoanResult(null);
    setTimeout(() => {
      // Custom explainable scoring calculation based on real financial patterns
      const creditFactor = (loanCredit - 300) / 550 * 500; // up to 500 points
      const incomeFactor = (loanIncome / 250) * 300; // up to 300 points
      const dtiFactor = -(loanDti / 80) * 350; // negative drag
      const amountFactor = -(loanAmount / 500) * 200; // negative drag
      const employmentFactor = loanEmployed === "employed" ? 150 : loanEmployed === "self" ? 50 : -200;

      const baseValue = 400; // average score baseline
      const totalScore = baseValue + creditFactor + incomeFactor + dtiFactor + amountFactor + employmentFactor;
      const isApproved = totalScore > 620;

      setLoanResult({
        score: Math.round(totalScore),
        isApproved,
        baseValue,
        contributions: [
          { name: "Credit Score impact", val: Math.round(creditFactor), isPositive: creditFactor >= 0 },
          { name: "Annual Income impact", val: Math.round(incomeFactor), isPositive: incomeFactor >= 0 },
          { name: "Debt-to-Income drag", val: Math.round(dtiFactor), isPositive: dtiFactor >= 0 },
          { name: "Requested Loan size factor", val: Math.round(amountFactor), isPositive: amountFactor >= 0 },
          { name: "Employment stability adjust", val: Math.round(employmentFactor), isPositive: employmentFactor >= 0 }
        ]
      });
      setIsLoanAnalyzing(false);
    }, 1200);
  };

  // --- PLAYGROUND 2: AI Deepfake Detection Platform ---
  const presetFaces = [
    {
      id: "real-ceo",
      name: "Marcus (CEO Portrait)",
      type: "Authentic Photograph",
      imgUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuA1yuL20CC140PFc-f3I3qvxtJU71WtmrKPoXrwptHggg5ZDM7IAeYC_ULuWoQnDiL1pj4DOArwzmgaIXpjCJxUa0wEgeF5lWSfR3Wdn4d9DnW5phzMBIbaOjKgsc_zaiWscVXWFmTF4oZCvgucN0V7i_Z0CRZyTynx3SgE3QF1NoZWRG0AzFMlZmb899KFJyg7BpgdP2k2jeJl4VVZrl0uWccaZchveeIaInvwjdkuV49ONbpB500mrFZrP7UBez9fo2YB-TeydA",
      isFake: false,
      textureScore: 97,
      lightScore: 94,
      boundaryScore: 99,
      overall: 96,
      landmarks: []
    },
    {
      id: "ai-gan",
      name: "Sophia (AI Generated)",
      type: "Synthetic - GAN / StyleGAN",
      imgUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=400&h=450",
      isFake: true,
      textureScore: 23,
      lightScore: 45,
      boundaryScore: 31,
      overall: 88, // Fake confidence
      landmarks: [
        { x: "42%", y: "45%", label: "Asymmetric Pupils (StyleGAN signature)", desc: "Minor structural mismatch in iris textures." },
        { x: "55%", y: "78%", label: "Asymmetric Earring", desc: "Background-blending ears and asymmetrical jewelry are highly common in synthetic images." }
      ]
    },
    {
      id: "deepfake-swap",
      name: "Elena (Politician Interview)",
      type: "Manipulated - DeepFaceSwap",
      imgUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400&h=450",
      isFake: true,
      textureScore: 14,
      lightScore: 28,
      boundaryScore: 18,
      overall: 94, // Fake confidence
      landmarks: [
        { x: "50%", y: "55%", label: "Blending boundary artifact", desc: "Faint visual seam found around the mouth and nose junction." },
        { x: "32%", y: "30%", label: "Lighting incoherency", desc: "Light angle on the nose does not align with the surrounding facial shadows." }
      ]
    }
  ];

  const [selectedFace, setSelectedFace] = useState(presetFaces[0]);
  const [isDeepfakeScanning, setIsDeepfakeScanning] = useState<boolean>(false);
  const [deepfakeResult, setDeepfakeResult] = useState<any | null>(null);
  const [selectedLandmark, setSelectedLandmark] = useState<any | null>(null);

  const startDeepfakeScan = () => {
    setIsDeepfakeScanning(true);
    setDeepfakeResult(null);
    setSelectedLandmark(null);
    setTimeout(() => {
      setDeepfakeResult({
        scanned: true,
        isFake: selectedFace.isFake,
        overall: selectedFace.overall,
        metrics: [
          { name: "Texture Micro-Coherency", val: selectedFace.textureScore, status: selectedFace.textureScore > 70 ? "Excellent" : "Suspicious" },
          { name: "Spectral Lighting Alignment", val: selectedFace.lightScore, status: selectedFace.lightScore > 70 ? "Excellent" : "Incoherent" },
          { name: "Temporal/Boundary Continuity", val: selectedFace.boundaryScore, status: selectedFace.boundaryScore > 70 ? "Sharp" : "Manipulated" }
        ],
        landmarks: selectedFace.landmarks
      });
      setIsDeepfakeScanning(false);
    }, 1800);
  };

  // --- PLAYGROUND 3: Smart Waste Segregator ---
  const wasteItems = [
    { id: "pete-bottle", name: "PET Plastic Bottle", icon: "🍼", category: "Recyclable", description: "Made of high-density polyethylene. Easily shredded and turned into new fibers." },
    { id: "apple-core", name: "Organic Apple Core", icon: "🍎", category: "Organic", description: "Biodegradable organic matter. Perfect for industrial composting piles." },
    { id: "cola-can", name: "Aluminum Soda Can", icon: "🥫", category: "Recyclable", description: "Infinitely recyclable. Melting metal consumes 95% less energy than raw mining." },
    { id: "shipping-box", name: "Cardboard Box", icon: "📦", category: "Recyclable", description: "Clean paper fiber, readily biodegradable or recyclable into packing sheets." },
    { id: "dead-battery", name: "Lithium Ion Battery", icon: "🔋", category: "Hazardous / E-Waste", description: "Contains toxic metals. Highly flammable in landfills. Requires specialized recycling center." },
    { id: "broken-bulb", name: "Fluorescent Light Bulb", icon: "💡", category: "Hazardous / E-Waste", description: "Contains micro-trace mercury vapor. Must be disposed of at toxic drop-off yards." }
  ];

  const [scannedWaste, setScannedWaste] = useState<any | null>(null);
  const [isWasteScanning, setIsWasteScanning] = useState<boolean>(false);
  const [wasteCounters, setWasteCounters] = useState({ Recyclable: 14, Organic: 8, "Hazardous / E-Waste": 3 });

  const scanWasteItem = (item: typeof wasteItems[0]) => {
    setIsWasteScanning(true);
    setScannedWaste(null);
    setTimeout(() => {
      setScannedWaste(item);
      setWasteCounters(prev => ({
        ...prev,
        [item.category]: prev[item.category as keyof typeof prev] + 1
      }));
      setIsWasteScanning(false);
    }, 1000);
  };

  // --- PLAYGROUND 4: AI Study Planner with Gemini API ---
  const [plannerSubject, setPlannerSubject] = useState<string>("Deep Learning with TensorFlow");
  const [plannerDays, setPlannerDays] = useState<number>(7);
  const [plannerHours, setPlannerHours] = useState<number>(4);
  const [plannerStyle, setPlannerStyle] = useState<string>("Practical & Coding Hands-on");
  const [plannerResult, setPlannerResult] = useState<StudyPlan | null>(null);
  const [isPlannerLoading, setIsPlannerLoading] = useState<boolean>(false);
  const [plannerError, setPlannerError] = useState<string | null>(null);
  const [checkedDays, setCheckedDays] = useState<Record<number, boolean>>({});

  const generateAIStudyPlan = async () => {
    setIsPlannerLoading(true);
    setPlannerError(null);
    setPlannerResult(null);
    setCheckedDays({});

    try {
      const response = await fetch("/api/generate-plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          subject: plannerSubject,
          durationDays: plannerDays,
          dailyHours: plannerHours,
          learningStyle: plannerStyle
        })
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || "Failed to generate plan from server.");
      }

      const data: StudyPlan = await response.json();
      setPlannerResult(data);
    } catch (err: any) {
      console.error(err);
      setPlannerError(err.message || "Something went wrong while connecting to Gemini.");
    } finally {
      setIsPlannerLoading(false);
    }
  };

  const toggleDayCheck = (dayNum: number) => {
    setCheckedDays(prev => ({
      ...prev,
      [dayNum]: !prev[dayNum]
    }));
  };

  const getPlannerCompletionRate = () => {
    if (!plannerResult) return 0;
    const totalDays = plannerResult.schedule.length;
    const completedDays = Object.values(checkedDays).filter(Boolean).length;
    return Math.round((completedDays / totalDays) * 100);
  };

  return (
    <div id="ai-playgrounds-root" className="w-full">
      {/* Navigation Sub-Tabs */}
      <div className="flex flex-wrap justify-center gap-2 mb-10">
        <button
          onClick={() => setActiveTab('loan')}
          className={`flex items-center gap-2 px-6 py-3 rounded-full font-label-md text-sm border transition-all ${
            activeTab === 'loan'
              ? 'bg-primary text-on-primary border-primary shadow-[0_10px_20px_rgba(124,58,237,0.15)]'
              : 'bg-white text-on-surface-variant hover:text-primary border-outline-variant/30 hover:bg-primary/5'
          }`}
        >
          <Activity size={16} />
          Explainable AI Demo
        </button>
        <button
          onClick={() => setActiveTab('deepfake')}
          className={`flex items-center gap-2 px-6 py-3 rounded-full font-label-md text-sm border transition-all ${
            activeTab === 'deepfake'
              ? 'bg-primary text-on-primary border-primary shadow-[0_10px_20px_rgba(124,58,237,0.15)]'
              : 'bg-white text-on-surface-variant hover:text-primary border-outline-variant/30 hover:bg-primary/5'
          }`}
        >
          <ShieldAlert size={16} />
          Deepfake Scanner
        </button>
        <button
          onClick={() => setActiveTab('waste')}
          className={`flex items-center gap-2 px-6 py-3 rounded-full font-label-md text-sm border transition-all ${
            activeTab === 'waste'
              ? 'bg-primary text-on-primary border-primary shadow-[0_10px_20px_rgba(124,58,237,0.15)]'
              : 'bg-white text-on-surface-variant hover:text-primary border-outline-variant/30 hover:bg-primary/5'
          }`}
        >
          <Trash2 size={16} />
          Smart IoT Waste Sorter
        </button>
        <button
          onClick={() => setActiveTab('planner')}
          className={`flex items-center gap-2 px-6 py-3 rounded-full font-label-md text-sm border transition-all ${
            activeTab === 'planner'
              ? 'bg-primary text-on-primary border-primary shadow-[0_10px_20px_rgba(124,58,237,0.15)]'
              : 'bg-white text-on-surface-variant hover:text-primary border-outline-variant/30 hover:bg-primary/5'
          }`}
        >
          <Sparkles size={16} />
          AI Study Planner (Live Gemini)
        </button>
      </div>

      {/* Main Simulation Board */}
      <div className="glass-card rounded-[2.5rem] p-8 md:p-12 min-h-[500px]">
        {/* --- TAB 1: Explainable AI --- */}
        {activeTab === 'loan' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5 flex flex-col gap-6">
              <div>
                <h3 className="font-headline-md text-2xl text-on-background mb-2">Loan Approval Simulator</h3>
                <p className="text-on-surface-variant text-sm">
                  Tweak application metrics and run our decision-making pipeline. Observe the custom SHAP waterfall chart explaining feature attributions live.
                </p>
              </div>

              {/* Sliders */}
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-xs font-semibold text-on-surface-variant mb-1">
                    <span>Annual Income</span>
                    <span className="text-primary font-bold">${loanIncome}k</span>
                  </div>
                  <input 
                    type="range" min="15" max="250" value={loanIncome} 
                    onChange={e => setLoanIncome(Number(e.target.value))}
                    className="w-full accent-primary h-1.5 bg-surface-container rounded-lg appearance-none cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold text-on-surface-variant mb-1">
                    <span>Credit Score (FICO)</span>
                    <span className="text-primary font-bold">{loanCredit}</span>
                  </div>
                  <input 
                    type="range" min="300" max="850" value={loanCredit} 
                    onChange={e => setLoanCredit(Number(e.target.value))}
                    className="w-full accent-primary h-1.5 bg-surface-container rounded-lg appearance-none cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold text-on-surface-variant mb-1">
                    <span>Debt-To-Income (DTI)</span>
                    <span className="text-primary font-bold">{loanDti}%</span>
                  </div>
                  <input 
                    type="range" min="5" max="80" value={loanDti} 
                    onChange={e => setLoanDti(Number(e.target.value))}
                    className="w-full accent-primary h-1.5 bg-surface-container rounded-lg appearance-none cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold text-on-surface-variant mb-1">
                    <span>Requested Loan Amount</span>
                    <span className="text-primary font-bold">${loanAmount}k</span>
                  </div>
                  <input 
                    type="range" min="10" max="500" value={loanAmount} 
                    onChange={e => setLoanAmount(Number(e.target.value))}
                    className="w-full accent-primary h-1.5 bg-surface-container rounded-lg appearance-none cursor-pointer"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-on-surface-variant mb-1.5">Employment Status</label>
                  <select 
                    value={loanEmployed} 
                    onChange={e => setLoanEmployed(e.target.value)}
                    className="w-full rounded-xl bg-surface-container-low border border-outline-variant/30 p-3 text-sm focus:outline-none focus:border-primary text-on-background"
                  >
                    <option value="employed">Employed (Full-time)</option>
                    <option value="self">Self-Employed / Contractor</option>
                    <option value="unemployed">Unemployed</option>
                  </select>
                </div>
              </div>

              <button
                onClick={runLoanAnalysis}
                disabled={isLoanAnalyzing}
                className="w-full bg-gradient-to-r from-primary to-surface-tint text-on-primary py-3.5 rounded-xl font-label-md text-sm hover:shadow-[0_10px_20px_rgba(124,58,237,0.15)] transition-all flex items-center justify-center gap-2"
              >
                {isLoanAnalyzing ? (
                  <>
                    <Loader2 className="animate-spin" size={16} />
                    Calculating SHAP Explanations...
                  </>
                ) : (
                  <>
                    <Activity size={16} />
                    Analyze Application & Explain
                  </>
                )}
              </button>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-center border-t lg:border-t-0 lg:border-l border-outline-variant/20 pt-8 lg:pt-0 lg:pl-10">
              {loanResult ? (
                <div className="flex flex-col gap-6">
                  {/* Approval Decision Badge */}
                  <div className={`p-6 rounded-2xl border flex items-center justify-between ${
                    loanResult.isApproved 
                      ? "bg-green-500/5 border-green-500/20 text-green-700" 
                      : "bg-rose-500/5 border-rose-500/20 text-rose-700"
                  }`}>
                    <div className="flex items-center gap-3">
                      {loanResult.isApproved ? (
                        <CheckCircle2 className="text-green-500" size={32} />
                      ) : (
                        <AlertCircle className="text-rose-500" size={32} />
                      )}
                      <div>
                        <h4 className="font-bold text-lg font-headline-md">
                          Decision: {loanResult.isApproved ? "Approved" : "Rejected"}
                        </h4>
                        <p className="text-xs text-on-surface-variant opacity-90 mt-0.5">
                          SHAP Logic Threshold score: {loanResult.score} (Base required: 620)
                        </p>
                      </div>
                    </div>
                    <span className="font-mono text-3xl font-black">{loanResult.score}</span>
                  </div>

                  {/* SHAP Explanation Graph */}
                  <div>
                    <h4 className="font-bold text-sm text-on-surface-variant uppercase tracking-wider mb-4 flex items-center gap-1.5">
                      <BrainCircuit size={16} className="text-primary" /> Feature Contribution Map (SHAP Values)
                    </h4>
                    
                    <div className="space-y-3.5">
                      {/* Baseline */}
                      <div className="flex items-center text-xs">
                        <span className="w-44 font-semibold text-on-surface-variant text-right pr-4">Average Base Scenario</span>
                        <div className="flex-1 flex items-center gap-2">
                          <div className="h-4 bg-surface-container rounded-sm w-32 border border-outline-variant/20"></div>
                          <span className="font-mono text-on-surface-variant font-medium">+{loanResult.baseValue}</span>
                        </div>
                      </div>

                      {/* Map contributions */}
                      {loanResult.contributions.map((item: any, idx: number) => {
                        const absVal = Math.abs(item.val);
                        // Scale width proportionally
                        const maxVal = 500;
                        const widthPct = Math.min(100, Math.max(10, (absVal / maxVal) * 100)) + "%";

                        return (
                          <div key={idx} className="flex items-center text-xs">
                            <span className="w-44 font-semibold text-on-surface-variant text-right pr-4">{item.name}</span>
                            <div className="flex-1 flex items-center gap-2">
                              <div className="flex-1">
                                <div 
                                  style={{ width: widthPct }}
                                  className={`h-4 rounded-sm transition-all duration-700 ${
                                    item.isPositive 
                                      ? "bg-green-500/20 border border-green-500/30" 
                                      : "bg-rose-500/20 border border-rose-500/30"
                                  }`}
                                />
                              </div>
                              <span className={`font-mono font-bold w-12 ${
                                item.isPositive ? "text-green-600" : "text-rose-600"
                              }`}>
                                {item.isPositive ? "+" : ""}{item.val}
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <p className="text-xs text-on-surface-variant bg-surface-container/50 border border-outline-variant/20 p-4 rounded-xl leading-relaxed">
                    <strong>XAI Analysis:</strong> In this credit run, FICO weighting and verified income represent the principal positive drivers. Green blocks represent attributes pushing the prediction toward approval, while Red represents drag. SHAP methodology reveals that <strong>{loanResult.contributions.reduce((prev: any, current: any) => Math.abs(current.val) > Math.abs(prev.val) ? current : prev).name}</strong> has the highest local influence on this individual case.
                  </p>
                </div>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-center p-6 opacity-60">
                  <Sliders className="text-primary mb-4 animate-bounce" size={48} />
                  <p className="font-headline-md text-lg text-on-background font-semibold">Ready for Neural Assessment</p>
                  <p className="text-sm text-on-surface-variant max-w-sm mt-2">
                    Click the "Analyze Application" button to compile decision attributes and display SHAP water-falls.
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* --- TAB 2: Deepfake Detection --- */}
        {activeTab === 'deepfake' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5 flex flex-col gap-6">
              <div>
                <h3 className="font-headline-md text-2xl text-on-background mb-2">Deepfake Artifact Platform</h3>
                <p className="text-on-surface-variant text-sm">
                  Select a photo below to test the Convolutional Neural Network (CNN) feature map scanner.
                </p>
              </div>

              {/* Selection cards */}
              <div className="grid grid-cols-3 gap-3">
                {presetFaces.map((face) => (
                  <button
                    key={face.id}
                    onClick={() => {
                      setSelectedFace(face);
                      setDeepfakeResult(null);
                      setSelectedLandmark(null);
                    }}
                    className={`p-2 rounded-xl border text-left transition-all ${
                      selectedFace.id === face.id
                        ? "border-primary bg-primary/5 ring-1 ring-primary"
                        : "border-outline-variant/20 bg-white hover:border-primary/55"
                    }`}
                  >
                    <img src={face.imgUrl} className="w-full aspect-[4/5] object-cover rounded-lg mb-2" alt={face.name} referrerPolicy="no-referrer" />
                    <span className="block text-[11px] font-bold text-on-background truncate">{face.name}</span>
                    <span className="block text-[9px] text-on-surface-variant truncate">{face.type}</span>
                  </button>
                ))}
              </div>

              <button
                onClick={startDeepfakeScan}
                disabled={isDeepfakeScanning}
                className="w-full bg-gradient-to-r from-primary to-surface-tint text-on-primary py-3.5 rounded-xl font-label-md text-sm hover:shadow-[0_10px_20px_rgba(124,58,237,0.15)] transition-all flex items-center justify-center gap-2"
              >
                {isDeepfakeScanning ? (
                  <>
                    <Loader2 className="animate-spin" size={16} />
                    Scanning Pixel Coordinates...
                  </>
                ) : (
                  <>
                    <Activity size={16} />
                    Scan Image for Manipulation
                  </>
                )}
              </button>
            </div>

            <div className="lg:col-span-7 flex flex-col lg:flex-row gap-8 border-t lg:border-t-0 lg:border-l border-outline-variant/20 pt-8 lg:pt-0 lg:pl-10">
              {/* Photo Area with visual scanning overlay */}
              <div className="relative w-full max-w-[280px] aspect-[4/5] mx-auto rounded-2xl overflow-hidden shadow-lg border border-outline-variant/20 bg-black flex-shrink-0">
                <img src={selectedFace.imgUrl} className="w-full h-full object-cover" alt="Scan Subject" referrerPolicy="no-referrer" />
                
                {/* Scanner Laser Sweep */}
                {isDeepfakeScanning && (
                  <div className="absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-primary to-transparent animate-pulse shadow-[0_0_15px_#7c3aed] z-10" 
                    style={{
                      animation: "scanLine 2s infinite ease-in-out",
                      transform: "translateY(0px)"
                    }}
                  />
                )}

                {/* Draw Landmark Indicators when scanned */}
                {deepfakeResult?.landmarks?.map((mark: any, idx: number) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedLandmark(mark)}
                    style={{ left: mark.x, top: mark.y }}
                    className={`absolute w-5 h-5 rounded-full flex items-center justify-center border-2 border-white -ml-2.5 -mt-2.5 transition-all z-20 ${
                      selectedLandmark?.label === mark.label 
                        ? "bg-rose-500 scale-125 animate-ping" 
                        : "bg-primary animate-pulse"
                    }`}
                    title={mark.label}
                  >
                    <span className="text-[9px] text-white font-black font-mono">!</span>
                  </button>
                ))}
              </div>

              {/* Analysis output */}
              <div className="flex-1 flex flex-col gap-5 justify-center">
                {deepfakeResult ? (
                  <div className="flex flex-col gap-4">
                    {/* Overall Verdict */}
                    <div className={`p-4 rounded-xl border flex items-center gap-3 ${
                      deepfakeResult.isFake
                        ? "bg-rose-500/5 border-rose-500/20 text-rose-700"
                        : "bg-green-500/5 border-green-500/20 text-green-700"
                    }`}>
                      {deepfakeResult.isFake ? (
                        <ShieldAlert className="text-rose-500" size={24} />
                      ) : (
                        <CheckCircle2 className="text-green-500" size={24} />
                      )}
                      <div>
                        <h4 className="font-bold text-sm">
                          VERDICT: {deepfakeResult.isFake ? "AI MANIPULATION IDENTIFIED" : "SECURE / AUTHENTIC"}
                        </h4>
                        <p className="text-xs text-on-surface-variant font-medium mt-0.5">
                          Classification Confidence: {deepfakeResult.overall}%
                        </p>
                      </div>
                    </div>

                    {/* CNN Metrics */}
                    <div className="space-y-2.5">
                      {deepfakeResult.metrics.map((metric: any, idx: number) => (
                        <div key={idx} className="text-xs bg-surface-container/30 border border-outline-variant/10 p-3 rounded-xl flex justify-between items-center">
                          <div>
                            <span className="block font-semibold text-on-surface-variant">{metric.name}</span>
                            <span className="text-[10px] text-on-surface-variant opacity-80">Metrics verification score</span>
                          </div>
                          <div className="text-right">
                            <span className="font-mono font-bold text-on-background block">{metric.val}%</span>
                            <span className={`text-[9px] font-bold ${
                              metric.val > 70 ? "text-green-600" : "text-rose-500"
                            }`}>{metric.status}</span>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Interactive landmark detailed block */}
                    {selectedLandmark ? (
                      <div className="bg-rose-500/5 border border-rose-500/10 p-3 rounded-xl text-xs">
                        <span className="block font-bold text-rose-700 flex items-center gap-1">
                          <AlertCircle size={12} /> {selectedLandmark.label}
                        </span>
                        <p className="text-on-surface-variant text-[11px] mt-1 leading-relaxed">{selectedLandmark.desc}</p>
                      </div>
                    ) : (
                      deepfakeResult.isFake && (
                        <div className="bg-primary/5 border border-primary/10 p-3 rounded-xl text-xs text-center">
                          <span className="text-primary text-[11px] font-semibold">💡 Click on pulsating markers inside the image to inspect facial anomalies.</span>
                        </div>
                      )
                    )}
                  </div>
                ) : (
                  <div className="h-full flex flex-col items-center justify-center text-center opacity-60">
                    <Cpu className="text-primary mb-3 animate-spin" size={32} />
                    <p className="font-headline-md text-base text-on-background font-semibold">CNN Analyzer Ready</p>
                    <p className="text-xs text-on-surface-variant mt-1">
                      Choose a face preset and hit "Scan" to run classification models.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* --- TAB 3: Smart Waste Segregator --- */}
        {activeTab === 'waste' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5 flex flex-col gap-6">
              <div>
                <h3 className="font-headline-md text-2xl text-on-background mb-2">Smart IoT Waste sorter</h3>
                <p className="text-on-surface-variant text-sm">
                  Click on any waste item below to simulate dropping it onto our conveyor scanner.
                </p>
              </div>

              {/* Grid of discard items */}
              <div className="grid grid-cols-2 gap-3">
                {wasteItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scanWasteItem(item)}
                    disabled={isWasteScanning}
                    className="flex flex-col items-center text-center p-4 bg-white hover:bg-primary/5 rounded-2xl border border-outline-variant/20 hover:border-primary transition-all group cursor-pointer"
                  >
                    <span className="text-4xl mb-2 group-hover:scale-110 transition-transform">{item.icon}</span>
                    <span className="text-xs font-bold text-on-background">{item.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-center border-t lg:border-t-0 lg:border-l border-outline-variant/20 pt-8 lg:pt-0 lg:pl-10">
              {scannedWaste ? (
                <div className="flex flex-col gap-6">
                  {/* Sorting Banner */}
                  <div className="bg-primary/5 border border-primary/20 p-6 rounded-2xl flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <span className="text-5xl">{scannedWaste.icon}</span>
                      <div>
                        <span className="block text-xs font-semibold text-primary uppercase tracking-widest">CNN IoT Classified</span>
                        <h4 className="font-headline-md text-xl font-bold text-on-background">{scannedWaste.name}</h4>
                        <span className={`inline-block px-2.5 py-1 rounded-full text-[10px] font-bold mt-1.5 ${
                          scannedWaste.category === "Recyclable" ? "bg-green-100 text-green-800" :
                          scannedWaste.category === "Organic" ? "bg-amber-100 text-amber-800" :
                          "bg-rose-100 text-rose-800"
                        }`}>
                          Destination: {scannedWaste.category}
                        </span>
                      </div>
                    </div>
                  </div>

                  <p className="text-xs text-on-surface-variant bg-surface-container/50 border border-outline-variant/20 p-4 rounded-xl leading-relaxed">
                    <strong>Green Tip:</strong> {scannedWaste.description} Discarding this correctly reduces community landfill emissions.
                  </p>

                  {/* Diversion stats */}
                  <div>
                    <h4 className="font-bold text-xs text-on-surface-variant uppercase tracking-wider mb-3">
                      📊 Household diverted statistics (Diverted runs)
                    </h4>
                    <div className="grid grid-cols-3 gap-3 text-center">
                      <div className="bg-green-500/5 border border-green-500/10 p-3 rounded-xl">
                        <span className="font-mono text-xl font-black text-green-600 block">{wasteCounters.Recyclable}</span>
                        <span className="text-[9px] text-on-surface-variant font-semibold">Recyclables (Grams)</span>
                      </div>
                      <div className="bg-amber-500/5 border border-amber-500/10 p-3 rounded-xl">
                        <span className="font-mono text-xl font-black text-amber-600 block">{wasteCounters.Organic}</span>
                        <span className="text-[9px] text-on-surface-variant font-semibold">Organic (Grams)</span>
                      </div>
                      <div className="bg-rose-500/5 border border-rose-500/10 p-3 rounded-xl">
                        <span className="font-mono text-xl font-black text-rose-600 block">{wasteCounters["Hazardous / E-Waste"]}</span>
                        <span className="text-[9px] text-on-surface-variant font-semibold">Hazardous (Grams)</span>
                      </div>
                    </div>
                  </div>
                </div>
              ) : isWasteScanning ? (
                <div className="flex flex-col items-center justify-center text-center p-6 gap-3">
                  <RefreshCw className="text-primary animate-spin" size={40} />
                  <p className="text-sm font-bold text-on-background">Triggering Laser Spectrometry Camera...</p>
                </div>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-center p-6 opacity-60">
                  <Trash2 className="text-primary mb-4 animate-bounce" size={48} />
                  <p className="font-headline-md text-lg text-on-background font-semibold">Ready to Sort</p>
                  <p className="text-sm text-on-surface-variant max-w-sm mt-2">
                    Click any waste object on the left to see our IoT classifier detect category routing in real time.
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* --- TAB 4: AI Study Planner --- */}
        {activeTab === 'planner' && (
          <div className="flex flex-col gap-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5">
                <h3 className="font-headline-md text-2xl text-on-background mb-2 flex items-center gap-2">
                  <BrainCircuit className="text-primary" /> Dynamic Gemini Study Architect
                </h3>
                <p className="text-on-surface-variant text-sm">
                  Leverage the server-side <strong>Gemini 3.5 Flash</strong> model to formulate structured, actionable study checklists customized to your timeframe and goal.
                </p>
              </div>

              {/* Inputs board */}
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 bg-surface-container/30 border border-outline-variant/15 p-6 rounded-2xl">
                <div>
                  <label className="block text-xs font-semibold text-on-surface-variant mb-1">Subject / Goal</label>
                  <input 
                    type="text" 
                    value={plannerSubject}
                    onChange={e => setPlannerSubject(e.target.value)}
                    placeholder="e.g. Deep Learning with PyTorch"
                    className="w-full rounded-xl bg-white border border-outline-variant/30 p-2.5 text-xs text-on-background focus:outline-none focus:border-primary"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-on-surface-variant mb-1">Study Duration (Days)</label>
                  <div className="flex items-center gap-2">
                    <input 
                      type="range" min="3" max="14" value={plannerDays}
                      onChange={e => setPlannerDays(Number(e.target.value))}
                      className="flex-1 accent-primary h-1.5 bg-surface-container rounded-lg appearance-none cursor-pointer"
                    />
                    <span className="text-xs font-bold font-mono text-primary bg-primary/10 px-2 py-1 rounded w-10 text-center">{plannerDays}d</span>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-on-surface-variant mb-1">Hours / Day</label>
                  <div className="flex items-center gap-2">
                    <input 
                      type="range" min="1" max="10" value={plannerHours}
                      onChange={e => setPlannerHours(Number(e.target.value))}
                      className="flex-1 accent-primary h-1.5 bg-surface-container rounded-lg appearance-none cursor-pointer"
                    />
                    <span className="text-xs font-bold font-mono text-primary bg-primary/10 px-2 py-1 rounded w-10 text-center">{plannerHours}h</span>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-on-surface-variant mb-1">Cognitive Style</label>
                  <select
                    value={plannerStyle}
                    onChange={e => setPlannerStyle(e.target.value)}
                    className="w-full rounded-xl bg-white border border-outline-variant/30 p-2 text-xs focus:outline-none focus:border-primary text-on-background"
                  >
                    <option value="Practical & Coding Hands-on">Practical & Coding (Hands-on)</option>
                    <option value="Theoretical Deep Dive">Theoretical Concepts & Proofs</option>
                    <option value="Visual & Architectural Diagrams">Visual (Diagrams & Block Layouts)</option>
                    <option value="Fast-paced Exam Preparation">High Speed / Key Cramming</option>
                  </select>
                </div>
              </div>
            </div>

            <button
              onClick={generateAIStudyPlan}
              disabled={isPlannerLoading}
              className="w-full bg-gradient-to-r from-primary to-surface-tint text-on-primary py-4 rounded-xl font-label-md text-sm hover:shadow-[0_10px_20px_rgba(124,58,237,0.15)] transition-all flex items-center justify-center gap-2"
            >
              {isPlannerLoading ? (
                <>
                  <Loader2 className="animate-spin" size={16} />
                  Formulating curriculum via Gemini 3.5...
                </>
              ) : (
                <>
                  <Sparkles size={16} />
                  Synthesize study schedule
                </>
              )}
            </button>

            {/* Error state */}
            {plannerError && (
              <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center gap-2">
                <AlertCircle size={16} />
                <span>{plannerError}</span>
              </div>
            )}

            {/* Render dynamically fetched study plan */}
            {plannerResult && (
              <div className="border-t border-outline-variant/20 pt-8 animate-fadeIn">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 bg-primary/5 p-5 rounded-2xl">
                  <div>
                    <span className="text-xs font-bold text-primary uppercase tracking-widest">Gemini Optimized Plan</span>
                    <h4 className="font-headline-md text-xl font-bold text-on-background mt-0.5">{plannerResult.subject}</h4>
                    <p className="text-xs text-on-surface-variant font-medium mt-1">
                      {plannerResult.durationDays} Days • {plannerResult.dailyHours} Hours/Day • {plannerResult.learningStyle}
                    </p>
                  </div>
                  {/* Progress tracker */}
                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <span className="block text-[10px] text-on-surface-variant font-bold uppercase tracking-wider">Completion progress</span>
                      <span className="font-mono text-lg font-black text-primary">{getPlannerCompletionRate()}%</span>
                    </div>
                    <div className="w-24 h-2 bg-surface-container rounded-full overflow-hidden">
                      <div 
                        style={{ width: `${getPlannerCompletionRate()}%` }}
                        className="h-full bg-primary transition-all duration-300"
                      />
                    </div>
                  </div>
                </div>

                {/* Day-by-Day Accordions */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {plannerResult.schedule.map((day) => (
                    <div 
                      key={day.day}
                      className={`p-5 rounded-2xl border transition-all ${
                        checkedDays[day.day] 
                          ? "bg-green-500/5 border-green-500/20" 
                          : "bg-white border-outline-variant/20 hover:border-primary/40"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3 mb-3">
                        <div>
                          <span className="text-xs font-bold text-primary uppercase font-mono bg-primary/10 px-2 py-0.5 rounded">
                            Day {day.day}
                          </span>
                          <h5 className="font-headline-md text-sm font-bold text-on-background mt-2">{day.focus}</h5>
                        </div>
                        <button
                          onClick={() => toggleDayCheck(day.day)}
                          className={`w-6 h-6 rounded-lg border flex items-center justify-center transition-all ${
                            checkedDays[day.day]
                              ? "bg-green-500 border-green-500 text-white"
                              : "border-outline-variant/50 hover:border-primary"
                          }`}
                        >
                          {checkedDays[day.day] && <Check size={14} strokeWidth={3} />}
                        </button>
                      </div>

                      {/* Topics */}
                      <div className="mb-3.5">
                        <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">Core focus checklist:</span>
                        <ul className="mt-1 space-y-1">
                          {day.topics.map((topic, idx) => (
                            <li key={idx} className="text-xs text-on-surface-variant flex items-center gap-1.5 leading-relaxed">
                              <span className="w-1.5 h-1.5 rounded-full bg-primary/50 flex-shrink-0" />
                              {topic}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Curated Resources */}
                      <div>
                        <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">Tactical resources:</span>
                        <div className="mt-1 space-y-1">
                          {day.resources.map((resStr, idx) => (
                            <div key={idx} className="text-xs text-primary/80 font-medium flex items-center gap-1 leading-relaxed bg-primary/5 rounded px-2 py-1">
                              <span>🚀 {resStr}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Expert tips */}
                <div className="mt-6 bg-amber-500/5 border border-amber-500/20 p-5 rounded-2xl">
                  <h5 className="font-bold text-xs text-amber-800 uppercase tracking-wider flex items-center gap-1.5 mb-2">
                    <BrainCircuit size={16} /> Curated Expert Optimization Tips
                  </h5>
                  <ul className="space-y-2">
                    {plannerResult.expertTips.map((tip, idx) => (
                      <li key={idx} className="text-xs text-on-surface-variant flex items-start gap-2 leading-relaxed">
                        <span className="text-amber-500 font-bold">★</span>
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {!plannerResult && !isPlannerLoading && (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 opacity-60">
                <Sparkles className="text-primary mb-3 animate-spin" size={32} />
                <p className="font-headline-md text-base text-on-background font-semibold">Gemini Curricular planner Ready</p>
                <p className="text-xs text-on-surface-variant mt-1">
                  Adjust parameters above and hit "Synthesize" to generate a live personalized day-by-day checklist from Gemini.
                </p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Animation Styles */}
      <style>{`
        @keyframes scanLine {
          0% { transform: translateY(0px); }
          50% { transform: translateY(350px); }
          100% { transform: translateY(0px); }
        }
      `}</style>
    </div>
  );
}
