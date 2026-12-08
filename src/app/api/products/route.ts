import type { NextRequest } from "next/server";
import { allRequirements } from "@/data/requirements";
import { SearchError, searchShopping } from "@/lib/serpapi";

/** GET /api/products?requirement=espresso أو مع &q=نص البحث */
export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const requirement = allRequirements.find((r) => r.id === params.get("requirement"));
  if (!requirement) {
    return Response.json({ error: "متطلب غير معروف." }, { status: 400 });
  }
  const text = (params.get("q") ?? "").trim().slice(0, 80);

  const apiKey = process.env.SERPAPI_API_KEY;
  if (!apiKey) {
    const products = requirement.demo.filter((p) => p.name.toLowerCase().includes(text.toLowerCase()));
    return Response.json({ demo: true, products, fetchedAt: new Date().toISOString() });
  }

  try {
    const result = await searchShopping(text || requirement.query, apiKey);
    return Response.json({ demo: false, ...result });
  } catch (error) {
    if (error instanceof SearchError) {
      return Response.json({ error: error.message }, { status: error.status });
    }
    console.error("Product search failed", error instanceof Error ? error.message : error);
    return Response.json({ error: "حدث خطأ غير متوقع." }, { status: 500 });
  }
}
