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
      className={`w-full py-3 px-4 rounded-lg font-semibold text-white transition ${
        disabled || isLoading
          ? "bg-gray-400 cursor-not-allowed"
          : "bg-indigo-600 hover:bg-indigo-700 active:scale-95"
      }`}
    >
      {isLoading ? "Analyzing..." : "Analyze Image"}
    </button>
  );
}
