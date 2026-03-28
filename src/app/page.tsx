"use client";

import { useState } from "react";
import ListingForm from "@/components/ListingForm";
import ListingResult from "@/components/ListingResult";

interface ListingData {
  title: string;
  bulletPoints: string[];
  description: string;
  keywords: string[];
}

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ListingData | null>(null);
  const [error, setError] = useState("");

  const handleSubmit = async (data: {
    productName: string;
    category: string;
    features: string;
    targetMarket: string;
    platform: string;
  }) => {
    setLoading(true);
    setError("");
    setResult(null);
    try {
      const res = await fetch("/api/generate-listing", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "请求失败");
      setResult(json);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "生成失败，请重试");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="max-w-4xl mx-auto px-4 py-8">
      <header className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">CrossListing AI</h1>
        <p className="text-gray-500 mt-2">AI驱动的跨境电商 Listing 生成工具 — 中文输入，英文输出</p>
      </header>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-white rounded-xl shadow-sm border p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">商品信息</h2>
          <ListingForm onSubmit={handleSubmit} loading={loading} />
        </div>

        <div className="bg-gray-50 rounded-xl shadow-sm border p-6">
          {error && (
            <div className="bg-red-50 text-red-600 p-3 rounded-lg mb-4">{error}</div>
          )}
          {result ? (
            <ListingResult data={result} />
          ) : (
            <div className="flex items-center justify-center h-full text-gray-400">
              {loading ? "AI 正在生成你的英文 Listing..." : "填写左侧商品信息，点击生成"}
            </div>
          )}
        </div>
      </div>

      <footer className="text-center text-gray-400 text-sm mt-12">
        CrossListing AI &copy; 2026 — 让跨境卖家轻松出海
      </footer>
    </main>
  );
}
