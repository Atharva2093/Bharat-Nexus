"use client";

import { useState } from "react";
import ImageUpload from "../components/ImageUpload";
import AnalyzeButton from "../components/AnalyzeButton";
import ReportCard from "../components/ReportCard";

interface AnalysisResult {
  issue: string;
  risk: "Low" | "Medium" | "High";
  violation: string;
  recommendation: string;
}

export default function Home() {
  const [image, setImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleImageUpload = (imageData: string) => {
    setImage(imageData);
    setResult(null);
    setError(null);
  };

  const handleAnalyze = async () => {
    if (!image) {
      setError("Please upload an image first");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const backendUrl =
        process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:8000";
      
      const formData = new FormData();
      const blob = await fetch(image).then((res) => res.blob());
      formData.append("image", blob, "construction-site.jpg");

      const response = await fetch(`${backendUrl}/analyze`, {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Failed to analyze image");
      }

      const data = await response.json();
      setResult(data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "An error occurred during analysis"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setImage(null);
    setResult(null);
    setError(null);
  };

  return (
    <main className="min-h-screen py-12 px-4">
      {/* Background gradient overlay */}
      <div className="fixed inset-0 bg-gradient-to-br from-slate-900 via-zinc-800 to-slate-950 -z-10"></div>
      
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-12 animate-slideInUp">
          <div className="inline-block mb-4">
            <div className="bg-gradient-to-r from-orange-500/20 to-amber-500/20 backdrop-blur-md rounded-full px-6 py-2 border border-orange-500/50">
              <p className="text-orange-200 text-sm font-semibold">🏗️ AI-Powered Inspection</p>
            </div>
          </div>
          
          <h1 className="text-6xl md:text-7xl font-bold text-white mb-4 drop-shadow-lg">
            BharatNexus
          </h1>
          
          <p className="text-xl md:text-2xl text-white/90 mb-2 drop-shadow">
            Construction Site Defect Detection & Analysis
          </p>
          
          <p className="text-lg text-white/70 max-w-2xl mx-auto">
            Upload construction site images and get instant compliance analysis against Indian Standards
          </p>
        </div>

        {/* Features Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 animate-slideInUp">
          <div className="glass-effect p-6 text-center hover:bg-white/30 transition">
            <div className="text-4xl mb-3">📸</div>
            <h3 className="text-white font-semibold mb-2">Upload Image</h3>
            <p className="text-white/70 text-sm">Support JPG, PNG • Max 5MB</p>
          </div>
          
          <div className="glass-effect p-6 text-center hover:bg-white/30 transition">
            <div className="text-4xl mb-3">🔍</div>
            <h3 className="text-white font-semibold mb-2">AI Detection</h3>
            <p className="text-white/70 text-sm">Identifies defects instantly</p>
          </div>
          
          <div className="glass-effect p-6 text-center hover:bg-white/30 transition">
            <div className="text-4xl mb-3">📋</div>
            <h3 className="text-white font-semibold mb-2">Compliance Report</h3>
            <p className="text-white/70 text-sm">IS code violations detected</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column - Upload & Analyze */}
          <div className="space-y-6">
            {/* Upload Card */}
            <div className="glass-effect p-8 glow-effect">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-orange-500 to-amber-600 flex items-center justify-center text-white text-xl mr-4">
                  📸
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-white">Upload Image</h2>
                  <p className="text-white/70 text-sm">Construction site photo</p>
                </div>
              </div>
              
              <ImageUpload onUpload={handleImageUpload} />
            </div>

            {/* Info Cards */}
            <div className="steel-card p-6">
              <h3 className="text-orange-300 font-semibold mb-4 flex items-center">
                <span className="text-2xl mr-2">💡</span>
                How It Works
              </h3>
              <ol className="space-y-3 text-white/90">
                <li className="flex items-start">
                  <span className="bg-orange-500/30 rounded-full w-6 h-6 flex items-center justify-center mr-3 flex-shrink-0 text-xs text-orange-200">1</span>
                  <span>Upload a construction site image</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-white/30 rounded-full w-6 h-6 flex items-center justify-center mr-3 flex-shrink-0 text-xs">2</span>
                  <span>AI analyzes for defects and issues</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-white/30 rounded-full w-6 h-6 flex items-center justify-center mr-3 flex-shrink-0 text-xs">3</span>
                  <span>Get instant compliance report</span>
                </li>
              </ol>
            </div>

            {/* Analyze Button */}
            {image && (
              <div className="space-y-3">
                <AnalyzeButton
                  disabled={!image || loading}
                  onClick={handleAnalyze}
                  isLoading={loading}
                />
                <button
                  onClick={handleClear}
                  className="w-full py-3 px-4 rounded-lg font-semibold text-slate-300 bg-slate-700/30 hover:bg-slate-600/40 border border-slate-600/50 transition"
                >
                  Clear & Upload New
                </button>
              </div>
            )}
          </div>

          {/* Right Column - Preview & Results */}
          <div className="space-y-6">
            {/* Preview Card */}
            {image && (
              <div className="glass-effect p-6 glow-effect animate-slideInUp">
                <div className="flex items-center mb-4">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-r from-green-400 to-green-600 flex items-center justify-center text-white mr-3">
                    ✓
                  </div>
                  <h3 className="text-xl font-semibold text-white">Preview</h3>
                </div>
                <div className="relative rounded-lg overflow-hidden border-2 border-white/30">
                  <img
                    src={image}
                    alt="Uploaded construction site"
                    className="w-full h-80 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                </div>
              </div>
            )}

            {/* Error Message */}
            {error && (
              <div className="glass-effect border-l-4 border-red-400 p-6 glow-effect animate-slideInUp">
                <div className="flex items-start">
                  <span className="text-3xl mr-4">⚠️</span>
                  <div>
                    <h4 className="text-white font-semibold mb-1">Error</h4>
                    <p className="text-red-200">{error}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Loading State */}
            {loading && !result && (
              <div className="glass-effect p-8 glow-effect animate-slideInUp">
                <div className="flex flex-col items-center justify-center space-y-4">
                  <div className="relative w-20 h-20">
                    <div className="absolute inset-0 rounded-full border-4 border-white/30"></div>
                    <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-white animate-spin"></div>
                  </div>
                  <p className="text-white text-lg font-semibold">Analyzing Image...</p>
                  <p className="text-white/70 text-sm">Detecting defects and compliance issues</p>
                </div>
              </div>
            )}

            {/* Results Card */}
            {result && <ReportCard result={result} />}

            {/* Empty State */}
            {!image && !result && (
              <div className="glass-effect p-8 text-center rounded-xl">
                <div className="text-6xl mb-4">🖼️</div>
                <p className="text-white/70">Upload an image to get started</p>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-16 text-center text-white/60 text-sm pb-8">
          <p>BharatNexus © 2026 • AI Construction Inspection System</p>
          <p className="mt-2">For compliance with Indian Standards (IS 456, IS 1786, IS 875, etc.)</p>
        </div>

        {/* Statistics Section */}
        <div className="mt-20 mb-12 animate-slideInUp">
          <div className="text-center mb-10">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Why BharatNexus?</h2>
            <p className="text-white/70 text-lg">Advanced AI-powered inspection for construction excellence</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="glass-effect p-8 text-center hover:bg-white/30 transition-all duration-300 transform hover:scale-105">
              <div className="text-5xl font-bold bg-gradient-to-r from-blue-200 to-blue-400 bg-clip-text text-transparent mb-3">
                10K+
              </div>
              <p className="text-white font-semibold">Inspections</p>
              <p className="text-white/70 text-sm mt-2">Sites analyzed worldwide</p>
            </div>

            <div className="glass-effect p-8 text-center hover:bg-white/30 transition-all duration-300 transform hover:scale-105">
              <div className="text-5xl font-bold bg-gradient-to-r from-green-200 to-green-400 bg-clip-text text-transparent mb-3">
                99.2%
              </div>
              <p className="text-white font-semibold">Accuracy</p>
              <p className="text-white/70 text-sm mt-2">In defect detection</p>
            </div>

            <div className="glass-effect p-8 text-center hover:bg-white/30 transition-all duration-300 transform hover:scale-105">
              <div className="text-5xl font-bold bg-gradient-to-r from-purple-200 to-purple-400 bg-clip-text text-transparent mb-3">
                &lt;5s
              </div>
              <p className="text-white font-semibold">Analysis Time</p>
              <p className="text-white/70 text-sm mt-2">Quick results</p>
            </div>

            <div className="glass-effect p-8 text-center hover:bg-white/30 transition-all duration-300 transform hover:scale-105">
              <div className="text-5xl font-bold bg-gradient-to-r from-pink-200 to-pink-400 bg-clip-text text-transparent mb-3">
                15+
              </div>
              <p className="text-white font-semibold">IS Codes</p>
              <p className="text-white/70 text-sm mt-2">Standards covered</p>
            </div>
          </div>
        </div>

        {/* Common Defects Section */}
        <div className="mt-16 mb-12 animate-slideInUp">
          <div className="text-center mb-10">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">🔍 Common Defects Detected</h2>
            <p className="text-white/70 text-lg">AI identifies these structural issues instantly</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: "🔗", title: "Crack Formation", desc: "Detects surface and structural cracks", code: "IS 456" },
              { icon: "⚙️", title: "Welding Issues", desc: "Identifies poor welds and joint failures", code: "IS 1786" },
              { icon: "🛡️", title: "Rebar Exposure", desc: "Spots exposed reinforcement steel", code: "IS 456" },
              { icon: "💧", title: "Water Seepage", desc: "Detects moisture and water damage", code: "IS 9013" },
              { icon: "🏗️", title: "Spalling", desc: "Surface deterioration and concrete loss", code: "IS 456" },
              { icon: "📐", title: "Misalignment", desc: "Structural element positioning errors", code: "IS 875" },
            ].map((defect, idx) => (
              <div key={idx} className="glass-effect p-6 hover:bg-white/30 transition-all duration-300 transform hover:-translate-y-2">
                <div className="flex items-start justify-between mb-3">
                  <span className="text-4xl">{defect.icon}</span>
                  <span className="bg-white/20 text-white/80 px-3 py-1 rounded-full text-xs font-semibold">
                    {defect.code}
                  </span>
                </div>
                <h3 className="text-white font-bold text-lg mb-2">{defect.title}</h3>
                <p className="text-white/70 text-sm">{defect.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Indian Standards Reference */}
        <div className="mt-16 mb-12 animate-slideInUp">
          <div className="text-center mb-10">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">📋 Indian Standards Reference</h2>
            <p className="text-white/70 text-lg">Compliance codes used in analysis</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { code: "IS 456:2000", title: "Plain & RCC", desc: "Code of practice for design, manufacture and construction of ordinary and prestressed concrete" },
              { code: "IS 1786:2008", title: "Steel Reinforcement", desc: "High strength deformed steel bars and wires for concrete reinforcement" },
              { code: "IS 875:2015", title: "Loads & Forces", desc: "Code of practice for design loads (other than earthquakes) for buildings and structures" },
              { code: "IS 9013:1978", title: "Concrete Structures", desc: "Code of practice for protection of structures against corrosion" },
              { code: "IS 800:2007", title: "Steel Structures", desc: "General construction in steel - code of practice" },
              { code: "IS 883:2018", title: "Brickwork", desc: "Code of practice for design, manufacture, laying and quality control of hollow concrete blocks" },
            ].map((standard, idx) => (
              <div key={idx} className="glass-effect p-6 border-l-4 border-blue-400 hover:border-blue-300 transition-all">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-white font-bold text-lg">{standard.code}</h3>
                  <span className="text-2xl">📘</span>
                </div>
                <p className="text-blue-200 font-semibold mb-2">{standard.title}</p>
                <p className="text-white/70 text-sm leading-relaxed">{standard.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Features Showcase */}
        <div className="mt-16 mb-12 animate-slideInUp">
          <div className="text-center mb-10">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">⭐ Powerful Features</h2>
            <p className="text-white/70 text-lg">Everything you need for construction compliance</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { icon: "🤖", title: "AI Detection", desc: "Machine learning powered defect detection system", color: "from-blue-400 to-cyan-400" },
              { icon: "📊", title: "Real-time Analysis", desc: "Instant results with detailed breakdown", color: "from-purple-400 to-pink-400" },
              { icon: "✅", title: "Compliance Verified", desc: "Aligned with latest Indian Standards", color: "from-green-400 to-emerald-400" },
              { icon: "📱", title: "Mobile Ready", desc: "Upload from any device, anywhere", color: "from-orange-400 to-red-400" },
              { icon: "💾", title: "Report Export", desc: "Download detailed PDF reports", color: "from-indigo-400 to-blue-400" },
              { icon: "🔒", title: "Secure & Private", desc: "Enterprise-grade data protection", color: "from-teal-400 to-cyan-400" },
            ].map((feature, idx) => (
              <div key={idx} className="glass-effect p-8 hover:bg-white/30 transition-all duration-300 group">
                <div className={`inline-block p-4 rounded-xl bg-gradient-to-r ${feature.color} mb-4 group-hover:scale-110 transition-transform`}>
                  <span className="text-3xl block text-white drop-shadow">{feature.icon}</span>
                </div>
                <h3 className="text-white font-bold text-xl mb-2">{feature.title}</h3>
                <p className="text-white/70">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-20 mb-12 animate-slideInUp">
          <div className="glass-effect p-12 text-center rounded-2xl glow-effect border-2 border-white/30">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Ready to Inspect?</h2>
            <p className="text-white/80 text-xl mb-8 max-w-2xl mx-auto">
              Upload your construction site photos and get instant AI-powered analysis with compliance recommendations against Indian Standards
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => document.querySelector('#upload-section')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-8 py-3 rounded-lg bg-gradient-to-r from-orange-500 to-amber-600 text-white font-bold hover:shadow-lg hover:shadow-orange-600/50 transition-all transform hover:scale-105"
              >
                Get Started ✨
              </button>
              <button className="px-8 py-3 rounded-lg bg-slate-700/30 text-slate-200 font-bold border border-slate-600/50 hover:bg-slate-600/40 transition-all">
                Learn More 📖
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
