import { NextRequest, NextResponse } from "next/server";
import { generateListing } from "@/lib/ai";
import { ListingInput } from "@/lib/types";
import { RATE_LIMIT_MS, RATE_LIMIT_MAX_ENTRIES, MAX_INPUT_LENGTH } from "@/lib/constants";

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

export async function POST(req: NextRequest) {
  try {
    cleanupRateLimit();

    const ip = req.headers.get("x-forwarded-for") || "unknown";
    const now = Date.now();
    const last = ipLastRequest.get(ip) || 0;
    if (now - last < RATE_LIMIT_MS) {
      return NextResponse.json({ error: "请求过于频繁，请稍后再试" }, { status: 429 });
    }
    ipLastRequest.set(ip, now);

    const body: ListingInput = await req.json();

    if (!body.productName?.trim() || !body.features?.trim()) {
      return NextResponse.json({ error: "请填写商品名称和特点" }, { status: 400 });
    }
    if (body.productName.length > MAX_INPUT_LENGTH || body.features.length > MAX_INPUT_LENGTH) {
      return NextResponse.json({ error: `输入内容不能超过${MAX_INPUT_LENGTH}字符` }, { status: 400 });
    }

    const result = await generateListing(body);
    return NextResponse.json(result);
  } catch (e: unknown) {
    const msg = e instanceof Error ? e.message : "生成失败，请重试";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
