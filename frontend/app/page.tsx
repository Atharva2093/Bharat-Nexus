"use client";

import { useState } from "react";
import ImageUpload from "@/components/ImageUpload";
import AnalyzeButton from "@/components/AnalyzeButton";
import ReportCard from "@/components/ReportCard";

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

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-2">
            BharatNexus
          </h1>
          <p className="text-xl text-gray-600">
            AI-Powered Construction Site Inspection & Compliance Analysis
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column - Upload & Analyze */}
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                Upload Site Image
              </h2>
              <ImageUpload onUpload={handleImageUpload} />
            </div>

            {image && (
              <AnalyzeButton
                disabled={!image || loading}
                onClick={handleAnalyze}
                isLoading={loading}
              />
            )}
          </div>

          {/* Right Column - Preview & Results */}
          <div className="space-y-6">
            {image && (
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">
                  Preview
                </h3>
                <img
                  src={image}
                  alt="Uploaded construction site"
                  className="w-full h-96 object-cover rounded-md"
                />
              </div>
            )}

            {error && (
              <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg">
                {error}
              </div>
            )}

            {result && <ReportCard result={result} />}

            {loading && !result && (
              <div className="bg-blue-100 border border-blue-400 text-blue-700 px-4 py-3 rounded-lg text-center">
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-700 mr-3"></div>
                  Analyzing image...
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
