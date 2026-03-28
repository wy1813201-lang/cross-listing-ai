"use client";

import { useState } from "react";
import { ListingInput } from "@/lib/types";
import { MAX_INPUT_LENGTH, MAX_CATEGORY_LENGTH } from "@/lib/constants";

interface Props {
  onSubmit: (data: ListingInput) => void;
  loading: boolean;
}

export default function ListingForm({ onSubmit, loading }: Props) {
  const [form, setForm] = useState<ListingInput>({
    productName: "",
    category: "",
    features: "",
    targetMarket: "美国",
    platform: "Amazon",
  });

  const update = (key: keyof ListingInput, val: string) =>
    setForm((f) => ({ ...f, [key]: val }));

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(form);
      }}
      className="space-y-4"
    >
      <div>
        <label htmlFor="productName" className="block text-sm font-medium text-gray-700 mb-1">
          商品名称 *
        </label>
        <input
          id="productName"
          type="text"
          value={form.productName}
          onChange={(e) => update("productName", e.target.value)}
          placeholder="例：不锈钢保温杯 500ml"
          maxLength={MAX_INPUT_LENGTH}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          required
        />
      </div>
      <div>
        <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-1">
          商品类目
        </label>
        <input
          id="category"
          type="text"
          value={form.category}
          onChange={(e) => update("category", e.target.value)}
          placeholder="例：厨房用品 / 户外运动"
          maxLength={MAX_CATEGORY_LENGTH}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>
      <div>
        <label htmlFor="features" className="block text-sm font-medium text-gray-700 mb-1">
          商品特点/卖点 *
        </label>
        <textarea
          id="features"
          value={form.features}
          onChange={(e) => update("features", e.target.value)}
          placeholder="例：双层真空隔热，12小时保温，食品级304不锈钢，防漏设计，便携提手"
          rows={3}
          maxLength={MAX_INPUT_LENGTH}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          required
        />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="targetMarket" className="block text-sm font-medium text-gray-700 mb-1">
            目标市场
          </label>
          <select
            id="targetMarket"
            value={form.targetMarket}
            onChange={(e) => update("targetMarket", e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option>美国</option>
            <option>欧洲</option>
            <option>日本</option>
            <option>东南亚</option>
            <option>全球</option>
          </select>
        </div>
        <div>
          <label htmlFor="platform" className="block text-sm font-medium text-gray-700 mb-1">
            销售平台
          </label>
          <select
            id="platform"
            value={form.platform}
            onChange={(e) => update("platform", e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option>Amazon</option>
            <option>Shopify</option>
            <option>eBay</option>
            <option>Walmart</option>
            <option>AliExpress</option>
          </select>
        </div>
      </div>
      <button
        type="submit"
        disabled={loading}
        aria-label={loading ? "正在生成中" : "生成英文Listing"}
        className="w-full py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 disabled:bg-gray-400 transition-colors"
      >
        {loading ? (
          <span className="flex items-center justify-center gap-2">
            <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            AI 生成中...
          </span>
        ) : (
          "生成英文 Listing"
        )}
      </button>
    </form>
  );
}
