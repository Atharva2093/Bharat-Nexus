"use client";

interface AnalyzeButtonProps {
  disabled: boolean;
  onClick: () => void;
  isLoading: boolean;
}

export default function AnalyzeButton({
  disabled,
  onClick,
  isLoading,
}: AnalyzeButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled || isLoading}
      className={`w-full py-4 px-6 rounded-lg font-bold text-lg transition-all duration-300 transform hover:scale-105 active:scale-95 flex items-center justify-center space-x-2 ${
        disabled || isLoading
          ? "bg-slate-700/30 text-slate-600 cursor-not-allowed border border-slate-600/30"
          : "bg-gradient-to-r from-orange-500 to-amber-600 text-white shadow-lg hover:shadow-2xl hover:shadow-orange-600/50 border border-orange-400/50 active:shadow-md"
      }`}
    >
      {isLoading ? (
        <>
          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
          <span>Analyzing...</span>
        </>
      ) : (
        <>
          <span className="text-xl">🔍</span>
          <span>Analyze Image</span>
        </>
      )}
    </button>
  );
}
