import { NextRequest, NextResponse } from "next/server";
import { searchProducts } from "@/lib/search";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q") ?? undefined;
  const filtersParam = searchParams.get("filters");
  let filters: Record<string, string[]> | undefined;

  if (filtersParam) {
    try {
      filters = JSON.parse(filtersParam);
    } catch (error) {
      return NextResponse.json(
        { error: "Invalid filters payload" },
        { status: 400 }
      );
    }
  }
  const results = await searchProducts({ query, filters });

  return NextResponse.json({
    results: results.slice(0, 8)
  });
}
