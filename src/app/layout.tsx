import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CrossListing AI - 跨境电商AI listing生成工具",
  description: "AI驱动的跨境电商商品listing生成器，一键生成Amazon/Shopify英文标题、五点描述、关键词",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body className="bg-gray-50 min-h-screen">{children}</body>
    </html>
  );
}
