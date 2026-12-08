import type { NextRequest } from "next/server";
import { findRequirement } from "@/data/projects";
import { getPrices, PricesError, type Scenario } from "@/lib/prices/service";

const scenarios: Scenario[] = ["empty", "error", "limit"];

/** GET /api/prices/[id] - يقبل معرّف منتج فقط، لا نص بحث حراً */
export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const scenario = scenarios.find((s) => s === request.nextUrl.searchParams.get("mock"));
  const { id } = await params;
  const product = findRequirement(id);
  if (!product) return Response.json({ error: "منتج غير معروف." }, { status: 404 });

  try {
    return Response.json(await getPrices(product, scenario));
  } catch (error) {
    if (error instanceof PricesError) {
      return Response.json({ error: error.message }, { status: 502 });
    }
    // نسجّل الرسالة فقط، ولا نطبع أي طلب أو ترويسة قد تحمل المفتاح
    console.error("Prices failed:", error instanceof Error ? error.message : "unknown");
    return Response.json({ error: "تعذّر جلب الأسعار." }, { status: 500 });
  }
}
