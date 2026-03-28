import { NextRequest, NextResponse } from "next/server";
import { generateListing } from "@/lib/ai";
import { ListingInput } from "@/lib/types";
import {
  RATE_LIMIT_MS,
  RATE_LIMIT_MAX_ENTRIES,
  MAX_INPUT_LENGTH,
  MAX_CATEGORY_LENGTH,
  VALID_MARKETS,
  VALID_PLATFORMS,
} from "@/lib/constants";

const ipLastRequest = new Map<string, number>();

function cleanupRateLimit() {
  if (ipLastRequest.size > RATE_LIMIT_MAX_ENTRIES) {
    const now = Date.now();
    const staleKeys: string[] = [];
    ipLastRequest.forEach((ts, ip) => {
      if (now - ts > RATE_LIMIT_MS * 10) staleKeys.push(ip);
    });
    staleKeys.forEach((ip) => ipLastRequest.delete(ip));
  }
}

function getClientIp(req: NextRequest): string {
  return (
    req.headers.get("x-real-ip") ||
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.ip ||
    "unknown"
  );
}

export async function POST(req: NextRequest) {
  try {
    cleanupRateLimit();

    const ip = getClientIp(req);
    const now = Date.now();
    const last = ipLastRequest.get(ip) || 0;
    if (now - last < RATE_LIMIT_MS) {
      return NextResponse.json({ error: "请求过于频繁，请稍后再试" }, { status: 429 });
    }
    ipLastRequest.set(ip, now);

    let body: ListingInput;
    try {
      body = await req.json();
    } catch {
      return NextResponse.json({ error: "请求格式错误" }, { status: 400 });
    }

    if (!body.productName?.trim() || !body.features?.trim()) {
      return NextResponse.json({ error: "请填写商品名称和特点" }, { status: 400 });
    }
    if (body.productName.length > MAX_INPUT_LENGTH || body.features.length > MAX_INPUT_LENGTH) {
      return NextResponse.json({ error: `输入内容不能超过${MAX_INPUT_LENGTH}字符` }, { status: 400 });
    }
    if (body.category && body.category.length > MAX_CATEGORY_LENGTH) {
      return NextResponse.json({ error: `类目不能超过${MAX_CATEGORY_LENGTH}字符` }, { status: 400 });
    }
    if (!VALID_MARKETS.includes(body.targetMarket as typeof VALID_MARKETS[number])) {
      return NextResponse.json({ error: "无效的目标市场" }, { status: 400 });
    }
    if (!VALID_PLATFORMS.includes(body.platform as typeof VALID_PLATFORMS[number])) {
      return NextResponse.json({ error: "无效的销售平台" }, { status: 400 });
    }

    const result = await generateListing(body);
    return NextResponse.json(result);
  } catch (e: unknown) {
    const msg = e instanceof Error ? e.message : "生成失败，请重试";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
