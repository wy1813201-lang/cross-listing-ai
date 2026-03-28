import { NextRequest, NextResponse } from "next/server";
import { generateListing, ListingInput } from "@/lib/ai";

export async function POST(req: NextRequest) {
  try {
    const body: ListingInput = await req.json();
    if (!body.productName || !body.features) {
      return NextResponse.json({ error: "请填写商品名称和特点" }, { status: 400 });
    }
    const result = await generateListing(body);
    return NextResponse.json(result);
  } catch (e: unknown) {
    const msg = e instanceof Error ? e.message : "生成失败，请重试";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
