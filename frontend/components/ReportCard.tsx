"use client";

interface AnalysisResult {
  issue: string;
  risk: "Low" | "Medium" | "High";
  violation: string;
  recommendation: string;
}

interface ReportCardProps {
  result: AnalysisResult;
}

const riskConfig = {
  Low: {
    bg: "from-teal-500/20 to-cyan-500/20",
    border: "border-teal-500/50",
    badge: "bg-teal-500/30 text-teal-200 border border-teal-500/50",
    icon: "✅",
    textColor: "text-teal-200",
    accentColor: "from-teal-400 to-cyan-500",
  },
  Medium: {
    bg: "from-orange-500/20 to-amber-500/20",
    border: "border-orange-500/50",
    badge: "bg-orange-500/30 text-orange-200 border border-orange-500/50",
    icon: "⚠️",
    textColor: "text-orange-200",
    accentColor: "from-orange-400 to-amber-500",
  },
  High: {
    bg: "from-red-600/20 to-rose-500/20",
    border: "border-red-500/50",
    badge: "bg-red-600/30 text-red-200 border border-red-500/50",
    icon: "🚨",
    textColor: "text-red-200",
    accentColor: "from-red-500 to-rose-500",
  },
};

export default function ReportCard({ result }: ReportCardProps) {
  const config = riskConfig[result.risk];

  return (
    <div className={`bg-gradient-to-br ${config.bg} border-2 ${config.border} rounded-2xl p-8 backdrop-blur-md glow-effect animate-slideInUp`}>
      <div className="space-y-6">
        {/* Header with Risk Level */}
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-3">
            <div className="text-5xl">{config.icon}</div>
            <div>
              <h3 className="text-3xl font-bold text-white">Analysis Report</h3>
              <p className="text-white/70 text-sm mt-1">Defect Detected & Analyzed</p>
            </div>
          </div>
          <span className={`px-4 py-2 rounded-full text-sm font-bold ${config.badge}`}>
            {result.risk} Risk
          </span>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-white/20 via-white/40 to-white/20"></div>

        {/* Issue Section */}
        <div className="space-y-2">
          <label className="block text-sm font-bold text-white/80 uppercase tracking-wider">
            🔍 Issue Detected
          </label>
          <div className={`bg-gradient-to-r ${config.accentColor} bg-opacity-20 border-l-4 border-current px-4 py-3 rounded-lg`}>
            <p className="text-2xl font-bold text-white">
              {result.issue}
            </p>
          </div>
        </div>

        {/* Violation Section */}
        <div className="space-y-2">
          <label className="block text-sm font-bold text-white/80 uppercase tracking-wider">
            📜 Indian Standard Violation
          </label>
          <div className="bg-white/10 border border-white/30 px-4 py-4 rounded-lg backdrop-blur-sm">
            <p className="font-mono text-lg font-bold text-white bg-gradient-to-r from-blue-200 to-purple-200 bg-clip-text text-transparent">
              {result.violation}
            </p>
          </div>
        </div>

        {/* Risk Assessment */}
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white/10 border border-white/30 rounded-lg p-3 text-center">
            <p className="text-white/70 text-xs font-semibold mb-1">SEVERITY</p>
            <p className="text-white font-bold text-lg">{result.risk}</p>
          </div>
          <div className="bg-white/10 border border-white/30 rounded-lg p-3 text-center">
            <p className="text-white/70 text-xs font-semibold mb-1">TYPE</p>
            <p className="text-white font-bold text-lg">Structural</p>
          </div>
          <div className="bg-white/10 border border-white/30 rounded-lg p-3 text-center">
            <p className="text-white/70 text-xs font-semibold mb-1">STATUS</p>
            <p className="text-white font-bold text-lg">Active</p>
          </div>
        </div>

        {/* Recommendation Section */}
        <div className="space-y-2">
          <label className="block text-sm font-bold text-white/80 uppercase tracking-wider">
            💡 Recommended Action
          </label>
          <div className="bg-white/10 border border-white/30 rounded-lg p-4 space-y-3">
            <p className="text-white leading-relaxed font-medium">
              {result.recommendation}
            </p>
            
            {/* Action Priority Badge */}
            <div className="flex items-center space-x-2 pt-2">
              {result.risk === "High" && (
                <span className="inline-block bg-red-500/30 text-red-200 px-3 py-1 rounded-full text-xs font-semibold border border-red-400/50">
                  🔴 Immediate Action Required
                </span>
              )}
              {result.risk === "Medium" && (
                <span className="inline-block bg-yellow-500/30 text-yellow-200 px-3 py-1 rounded-full text-xs font-semibold border border-yellow-400/50">
                  🟡 Schedule within 2 weeks
                </span>
              )}
              {result.risk === "Low" && (
                <span className="inline-block bg-green-500/30 text-green-200 px-3 py-1 rounded-full text-xs font-semibold border border-green-400/50">
                  🟢 Schedule inspection
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-white/20 pt-4 flex items-center justify-between">
          <p className="text-xs text-white/60">✓ AI Analysis Complete</p>
          <p className="text-xs text-white/60">Compliant with IS Standards</p>
        </div>
      </div>
    </div>
  );
}
