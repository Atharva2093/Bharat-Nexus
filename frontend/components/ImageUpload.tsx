"use client";

import { ChangeEvent, useRef, useState } from "react";

interface ImageUploadProps {
  onUpload: (imageData: string) => void;
}

export default function ImageUpload({ onUpload }: ImageUploadProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [dragActive, setDragActive] = useState(false);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      validateAndUpload(file);
    }
  };

  const validateAndUpload = (file: File) => {
    // Validate file type
    if (!file.type.startsWith("image/")) {
      alert("❌ Please upload a valid image file");
      return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      alert("❌ Image size must be less than 5MB");
      return;
    }

    // Convert to base64
    const reader = new FileReader();
    reader.onload = () => {
      onUpload(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    const file = e.dataTransfer.files?.[0];
    if (file) {
      validateAndUpload(file);
    }
  };

  return (
    <div className="space-y-4">
      <label
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        className={`flex items-center justify-center w-full px-4 py-12 border-2 border-dashed rounded-xl cursor-pointer transition-all duration-300 ${
          dragActive
            ? "border-orange-400 bg-orange-500/20 shadow-lg shadow-orange-600/30"
            : "border-slate-600/50 bg-slate-800/30 hover:border-orange-500/50 hover:bg-slate-800/50"
        }`}
      >
        <div className="flex flex-col items-center justify-center space-y-3 w-full">
          <div className={`text-5xl transition-transform duration-300 ${dragActive ? "scale-110" : ""}`}>
            {dragActive ? "📁" : "📸"}
          </div>
          <div className="text-center">
            <p className="text-white font-semibold text-lg">
              {dragActive ? "Drop your image here" : "Click to upload or drag and drop"}
            </p>
          </div>
        </div>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="hidden"
        />
      </label>
      <p className="text-slate-400 text-center text-sm font-medium">
        ✓ Supported: JPG, PNG, WebP | Max Size: 5MB
      </p>
    </div>
  );
}
