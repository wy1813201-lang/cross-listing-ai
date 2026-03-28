"use client";

import { useState } from "react";

interface Props {
  onSubmit: (data: {
    productName: string;
    category: string;
    features: string;
    targetMarket: string;
    platform: string;
  }) => void;
  loading: boolean;
}

export default function ListingForm({ onSubmit, loading }: Props) {
  const [form, setForm] = useState({
    productName: "",
    category: "",
    features: "",
    targetMarket: "美国",
    platform: "Amazon",
  });

  const update = (key: string, val: string) => setForm((f) => ({ ...f, [key]: val }));

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(form);
      }}
      className="space-y-4"
    >
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">商品名称 *</label>
        <input
          type="text"
          value={form.productName}
          onChange={(e) => update("productName", e.target.value)}
          placeholder="例：不锈钢保温杯 500ml"
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          required
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">商品类目</label>
        <input
          type="text"
          value={form.category}
          onChange={(e) => update("category", e.target.value)}
          placeholder="例：厨房用品 / 户外运动"
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">商品特点/卖点 *</label>
        <textarea
          value={form.features}
          onChange={(e) => update("features", e.target.value)}
          placeholder="例：双层真空隔热，12小时保温，食品级304不锈钢，防漏设计，便携提手"
          rows={3}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          required
        />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">目标市场</label>
          <select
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
          <label className="block text-sm font-medium text-gray-700 mb-1">销售平台</label>
          <select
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
        className="w-full py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 disabled:bg-gray-400 transition-colors"
      >
        {loading ? "AI 生成中..." : "生成英文 Listing"}
      </button>
    </form>
  );
}
