"use client";

import { useState, useRef } from "react";
import ListingForm from "@/components/ListingForm";
import ListingResult from "@/components/ListingResult";
import { ListingInput, ListingOutput } from "@/lib/types";

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ListingOutput | null>(null);
  const [error, setError] = useState("");
  const abortRef = useRef<AbortController | null>(null);

  const handleSubmit = async (data: ListingInput) => {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setLoading(true);
    setError("");
    setResult(null);
    try {
      const res = await fetch("/api/generate-listing", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        signal: controller.signal,
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "请求失败");
      setResult(json);
    } catch (e: unknown) {
      if (e instanceof Error && e.name === "AbortError") return;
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

        <div className="bg-gray-50 rounded-xl shadow-sm border p-6 min-h-[300px]">
          {error && (
            <div className="bg-red-50 text-red-600 p-3 rounded-lg mb-4" role="alert">{error}</div>
          )}
          {result ? (
            <ListingResult data={result} />
          ) : (
            <div className="flex items-center justify-center h-full text-gray-400" aria-live="polite">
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
