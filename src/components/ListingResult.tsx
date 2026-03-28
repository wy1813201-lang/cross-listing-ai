"use client";

import { useState } from "react";
import { ListingOutput } from "@/lib/types";

function CopyBtn({ text, label }: { text: string; label: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  const copy = async () => {
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      setStatus("copied");
      setTimeout(() => setStatus("idle"), 2000);
    } catch {
      setStatus("failed");
      setTimeout(() => setStatus("idle"), 2000);
    }
  };

  return (
    <button
      onClick={copy}
      aria-label={`复制${label}`}
      className="text-xs text-blue-500 hover:text-blue-700 ml-2 transition-colors"
    >
      {status === "copied" ? "已复制 ✓" : status === "failed" ? "复制失败" : "复制"}
    </button>
  );
}

export default function ListingResult({ data }: { data: ListingOutput }) {
  const allText = `Title:\n${data.title}\n\nBullet Points:\n${data.bulletPoints.map((b, i) => `${i + 1}. ${b}`).join("\n")}\n\nDescription:\n${data.description}\n\nKeywords:\n${data.keywords.join(", ")}`;

  return (
    <div className="space-y-5" role="region" aria-label="生成结果" lang="en">
      <div className="flex justify-between items-center">
        <h2 className="text-lg font-semibold text-gray-800">生成结果</h2>
        <CopyBtn text={allText} label="全部内容" />
      </div>

      <div>
        <h3 className="text-sm font-medium text-gray-500 mb-1">商品标题</h3>
        <p className="bg-white p-3 rounded-lg border text-gray-800">{data.title}</p>
      </div>

      <div>
        <h3 className="text-sm font-medium text-gray-500 mb-1">五点描述 (Bullet Points)</h3>
        <ul className="bg-white p-3 rounded-lg border space-y-2" role="list">
          {data.bulletPoints.map((bp, i) => (
            <li key={i} className="text-gray-800">
              <span className="font-medium text-blue-600 mr-2" aria-hidden="true">●</span>
              {bp}
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="text-sm font-medium text-gray-500 mb-1">商品描述</h3>
        <p className="bg-white p-3 rounded-lg border text-gray-800 whitespace-pre-line">{data.description}</p>
      </div>

      <div>
        <h3 className="text-sm font-medium text-gray-500 mb-1">搜索关键词</h3>
        <div className="flex flex-wrap gap-2" role="list" aria-label="搜索关键词列表">
          {data.keywords.map((kw, i) => (
            <span key={i} role="listitem" className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm">
              {kw}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
