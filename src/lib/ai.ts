import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

export interface ListingInput {
  productName: string;
  category: string;
  features: string;
  targetMarket: string;
  platform: string;
}

export interface ListingOutput {
  title: string;
  bulletPoints: string[];
  description: string;
  keywords: string[];
}

export async function generateListing(input: ListingInput): Promise<ListingOutput> {
  const prompt = `你是一个专业的跨境电商listing优化专家。请根据以下中文商品信息，生成优质的英文Amazon/Shopify商品listing。

商品名称：${input.productName}
商品类目：${input.category}
商品特点：${input.features}
目标市场：${input.targetMarket}
销售平台：${input.platform}

请严格按照以下JSON格式返回（不要包含其他内容）：
{
  "title": "英文商品标题（不超过200字符，包含核心关键词）",
  "bulletPoints": ["卖点1", "卖点2", "卖点3", "卖点4", "卖点5"],
  "description": "英文商品详细描述（2-3段，突出卖点和使用场景）",
  "keywords": ["关键词1", "关键词2", "关键词3", "关键词4", "关键词5", "关键词6", "关键词7", "关键词8"]
}`;

  const message = await client.messages.create({
    model: "claude-sonnet-4-20250514",
    max_tokens: 1500,
    messages: [{ role: "user", content: prompt }],
  });

  const text = message.content[0].type === "text" ? message.content[0].text : "";
  const jsonMatch = text.match(/\{[\s\S]*\}/);
  if (!jsonMatch) throw new Error("AI返回格式异常");
  return JSON.parse(jsonMatch[0]) as ListingOutput;
}
