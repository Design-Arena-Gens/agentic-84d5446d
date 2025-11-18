import { NextResponse } from "next/server";
import { fetchCollection, fetchBoxOfficeWeekend } from "@/lib/tmdb";

const CATEGORY_MAP: Record<string, "now_playing" | "popular" | "top_rated" | "upcoming"> = {
  now: "now_playing",
  trending: "popular",
  top_rated: "top_rated",
  upcoming: "upcoming",
};

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category") ?? "now";

  if (category === "box_office") {
    const movies = await fetchBoxOfficeWeekend();
    return NextResponse.json({
      category,
      fetchedAt: new Date().toISOString(),
      movies,
    });
  }

  const tmdbCategory = CATEGORY_MAP[category] ?? CATEGORY_MAP.now;
  const movies = await fetchCollection(tmdbCategory);

  return NextResponse.json({
    category,
    fetchedAt: new Date().toISOString(),
    movies,
  });
}
