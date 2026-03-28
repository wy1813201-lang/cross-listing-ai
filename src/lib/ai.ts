import Anthropic from "@anthropic-ai/sdk";
import { ListingInput, ListingOutput } from "./types";
import { AI_TIMEOUT_MS, AI_MODEL, AI_MAX_TOKENS, MAX_INPUT_LENGTH } from "./constants";

function getClient(): Anthropic {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey || apiKey === "your_api_key_here") {
    throw new Error("请在 .env.local 中配置有效的 ANTHROPIC_API_KEY");
  }
  return new Anthropic({ apiKey });
}

function sanitize(str: string): string {
  return str.replace(/[<>]/g, "").trim().slice(0, MAX_INPUT_LENGTH);
}

function validateOutput(data: unknown): ListingOutput {
  if (typeof data !== "object" || data === null) throw new Error("AI返回格式异常");
  const obj = data as Record<string, unknown>;
  if (typeof obj.title !== "string" || !obj.title.trim()) {
    throw new Error("AI返回缺少title字段");
  }
  if (!Array.isArray(obj.bulletPoints) || obj.bulletPoints.length === 0) {
    throw new Error("AI返回bulletPoints为空");
  }
  if (typeof obj.description !== "string" || !obj.description.trim()) {
    throw new Error("AI返回缺少description字段");
  }
  if (!Array.isArray(obj.keywords) || obj.keywords.length === 0) {
    throw new Error("AI返回keywords为空");
  }
  return {
    title: obj.title,
    bulletPoints: obj.bulletPoints.filter((b) => typeof b === "string" && b.trim()).map(String),
    description: obj.description,
    keywords: obj.keywords.filter((k) => typeof k === "string" && k.trim()).map(String),
  };
}

export async function generateListing(input: ListingInput): Promise<ListingOutput> {
  const client = getClient();
  const productName = sanitize(input.productName);
  const category = sanitize(input.category);
  const features = sanitize(input.features);
  const targetMarket = sanitize(input.targetMarket);
  const platform = sanitize(input.platform);

  const prompt = `你是一个专业的跨境电商listing优化专家。请根据以下中文商品信息，生成优质的英文Amazon/Shopify商品listing。

商品名称：${productName}
商品类目：${category}
商品特点：${features}
目标市场：${targetMarket}
销售平台：${platform}

请严格按照以下JSON格式返回（不要包含其他内容）：
{
  "title": "英文商品标题（不超过200字符，包含核心关键词）",
  "bulletPoints": ["卖点1", "卖点2", "卖点3", "卖点4", "卖点5"],
  "description": "英文商品详细描述（2-3段，突出卖点和使用场景）",
  "keywords": ["关键词1", "关键词2", "关键词3", "关键词4", "关键词5", "关键词6", "关键词7", "关键词8"]
}`;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), AI_TIMEOUT_MS);

  try {
    const message = await client.messages.create(
      {
        model: AI_MODEL,
        max_tokens: AI_MAX_TOKENS,
        messages: [{ role: "user", content: prompt }],
      },
      { signal: controller.signal }
    );

    if (!message.content || message.content.length === 0 || message.content[0].type !== "text") {
      throw new Error("AI返回内容为空，请重试");
    }

    const text = message.content[0].text;
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) throw new Error("AI返回格式异常，请重试");

    let parsed: unknown;
    try {
      parsed = JSON.parse(jsonMatch[0]);
    } catch {
      throw new Error("AI返回JSON解析失败，请重试");
    }

    return validateOutput(parsed);
  } catch (e: unknown) {
    if (e instanceof Error && e.name === "AbortError") {
      throw new Error("AI响应超时，请重试");
    }
    if (e instanceof Anthropic.APIError) {
      if (e.status === 401) throw new Error("API Key 无效，请检查配置");
      if (e.status === 429) throw new Error("API 调用频率超限，请稍后再试");
      throw new Error("AI服务暂时不可用，请稍后再试");
    }
    throw e;
  } finally {
    clearTimeout(timeout);
  }
}
