# CrossListing AI - 跨境电商AI Listing生成工具

AI驱动的跨境电商商品listing生成器。中文输入商品信息，一键生成英文Amazon/Shopify标题、五点描述、商品详情和搜索关键词。

## 功能

- 中文输入 → 英文Listing自动生成
- 支持Amazon、Shopify、eBay、Walmart、AliExpress
- 商品标题优化（含核心关键词）
- 五点卖点描述生成
- SEO搜索关键词推荐
- 一键复制结果

## 技术栈

- Next.js 14 + TypeScript
- Tailwind CSS
- Claude API (Anthropic)

## 快速开始

```bash
# 安装依赖
npm install

# 配置API Key
cp .env.local.example .env.local
# 编辑 .env.local 填入你的 Anthropic API Key

# 启动开发服务器
npm run dev
```

浏览器打开 http://localhost:3000

## License

MIT
