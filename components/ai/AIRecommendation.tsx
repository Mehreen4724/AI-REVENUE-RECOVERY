"use client";

import { useState } from "react";

type AIRecommendationProps = {
  revenue: number;
  orders: number;
  customers: number;
  refundRate: number;
};

type Result = {
  problem: string;
  cause: string;
  action: string;
  impact: "HIGH" | "MEDIUM" | "LOW";
};

export default function AIRecommendation({
  revenue,
  orders,
  customers,
  refundRate,
}: AIRecommendationProps) {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState("");

  const handleInvestigate = async () => {
    setLoading(true);
    setError("");
    setResult(null);

    try {
      const res = await fetch("/api/investigate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ revenue, orders, customers, refundRate }),
      });

      if (!res.ok) throw new Error("Request failed");

      const data = await res.json();
      setResult(data);
    } catch {
      setError("Could not get AI recommendation. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white border rounded-lg p-5 shadow-sm mt-6">
      <div className="flex items-center gap-2 mb-3">
        <span className="w-2 h-2 rounded-full bg-teal-500 inline-block" />
        <h2 className="text-lg font-semibold text-gray-900">AI Recommendation</h2>
      </div>

      {!result && !loading && (
        <p className="text-gray-500 text-sm">
          Click below to let AI analyze your store data and find the biggest issue.
        </p>
      )}

      {loading && <p className="text-gray-500 text-sm">Analyzing your store data...</p>}

      {error && <p className="text-sm text-red-500">{error}</p>}

      {result && (
        <div className="mt-2 space-y-2">
          <p className="text-gray-700">
            <span className="font-medium text-gray-900">Problem: </span>
            {result.problem}
          </p>
          <p className="text-gray-700">
            <span className="font-medium text-gray-900">Cause: </span>
            {result.cause}
          </p>
          <p className="text-gray-700">
            <span className="font-medium text-gray-900">Recommended action: </span>
            {result.action}
          </p>
          <span
            className={`inline-block text-xs font-semibold px-2 py-1 rounded ${
              result.impact === "HIGH"
                ? "bg-red-50 text-red-600"
                : result.impact === "MEDIUM"
                ? "bg-amber-50 text-amber-600"
                : "bg-gray-50 text-gray-600"
            }`}
          >
            Impact: {result.impact}
          </span>
        </div>
      )}

      <button
        onClick={handleInvestigate}
        disabled={loading}
        className="mt-4 bg-teal-600 text-white text-sm font-medium px-4 py-2 rounded-md hover:bg-teal-700 transition disabled:opacity-50"
      >
        {loading ? "Investigating..." : "Investigate"}
      </button>
    </div>
  );
}