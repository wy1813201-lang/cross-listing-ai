import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CrossListing AI - 跨境电商AI listing生成工具",
  description: "AI驱动的跨境电商商品listing生成器，一键生成Amazon/Shopify英文标题、五点描述、关键词",
  openGraph: {
    title: "CrossListing AI - 跨境电商AI listing生成工具",
    description: "中文输入商品信息，AI一键生成英文Amazon/Shopify商品listing",
    type: "website",
    locale: "zh_CN",
  },
  twitter: {
    card: "summary_large_image",
    title: "CrossListing AI - 跨境电商AI listing生成工具",
    description: "中文输入商品信息，AI一键生成英文Amazon/Shopify商品listing",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <head>
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🚀</text></svg>" />
      </head>
      <body className="bg-gray-50 min-h-screen">{children}</body>
    </html>
  );
}
