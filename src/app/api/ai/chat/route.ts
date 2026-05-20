import { NextResponse } from "next/server";
import { generateBasicReply } from "@/services/ai/chat";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const customerMessage = String(body.customerMessage || "").trim();

    if (!customerMessage) {
      return NextResponse.json(
        { ok: false, error: "customerMessage is required" },
        { status: 400 }
      );
    }

    const reply = await generateBasicReply({
      businessName: body.businessName,
      customerMessage,
      language: body.language
    });

    return NextResponse.json({ ok: true, data: { reply } });
  } catch {
    return NextResponse.json(
      { ok: false, error: "AI chat request failed" },
      { status: 500 }
    );
  }
}
