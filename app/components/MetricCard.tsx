// components/MetricCard.tsx
"use client";

import React from "react";
import ProgressBar from "./ProgressBar";

type MetricCardProps = {
  title: string;
  value: number;
  unit?: string;
  color: string;
  description: string;
};

export default function MetricCard({
  title,
  value,
  unit = "%",
  color,
  description,
}: MetricCardProps) {
  return (
    <div className="bg-white p-4 rounded-xl shadow-md flex-1">
      <h3 className="text-lg font-semibold mb-1">{title}</h3>
      <p className="text-sm text-gray-500 mb-3">{description}</p>
      <div className="flex items-center justify-between mb-2">
        <span className="text-2xl font-bold">{value}{unit}</span>
      </div>
      <ProgressBar value={value} color={color} />
    </div>
  );
}
