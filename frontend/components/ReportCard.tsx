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

const riskColors = {
  Low: {
    bg: "bg-green-50",
    border: "border-green-200",
    badge: "bg-green-100 text-green-800",
    text: "text-green-700",
  },
  Medium: {
    bg: "bg-yellow-50",
    border: "border-yellow-200",
    badge: "bg-yellow-100 text-yellow-800",
    text: "text-yellow-700",
  },
  High: {
    bg: "bg-red-50",
    border: "border-red-200",
    badge: "bg-red-100 text-red-800",
    text: "text-red-700",
  },
};

export default function ReportCard({ result }: ReportCardProps) {
  const colors = riskColors[result.risk];

  return (
    <div className={`${colors.bg} border-2 ${colors.border} rounded-lg p-6`}>
      <div className="space-y-4">
        {/* Risk Badge */}
        <div className="flex items-center justify-between">
          <h3 className="text-2xl font-bold text-gray-800">Analysis Report</h3>
          <span className={`px-3 py-1 rounded-full text-sm font-semibold ${colors.badge}`}>
            {result.risk} Risk
          </span>
        </div>

        {/* Issue */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">
            Issue Detected
          </label>
          <p className={`text-lg font-medium ${colors.text}`}>
            {result.issue}
          </p>
        </div>

        {/* Violation */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">
            Compliance Violation
          </label>
          <p className="text-gray-800 font-mono bg-white bg-opacity-50 px-3 py-2 rounded">
            {result.violation}
          </p>
        </div>

        {/* Recommendation */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">
            Recommended Action
          </label>
          <p className="text-gray-700 leading-relaxed">
            {result.recommendation}
          </p>
        </div>

        {/* Status Indicator */}
        <div className="pt-4 border-t border-gray-300 border-opacity-50">
          <p className="text-xs text-gray-600">
            ✓ Analysis completed using AI-powered detection
          </p>
        </div>
      </div>
    </div>
  );
}
