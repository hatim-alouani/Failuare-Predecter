// components/ProgressBar.tsx
"use client";

import React from "react";

type ProgressBarProps = {
  value: number;   // percentage (0-100)
  color: string;   // Tailwind color, e.g., "bg-green-500"
};

export default function ProgressBar({ value, color }: ProgressBarProps) {
  return (
    <div className="w-full bg-gray-200 rounded-full h-2">
      <div
        className={`h-2 rounded-full ${color}`}
        style={{ width: `${value}%` }}
      ></div>
    </div>
  );
}
