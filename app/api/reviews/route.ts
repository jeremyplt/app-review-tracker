import { NextResponse } from "next/server";

const APP_STORE_ID = process.env.APP_STORE_ID || "1614953101";

interface AppStoreEntry {
  "im:rating"?: { label: string };
  title?: { label: string };
  content?: { label: string };
  author?: { name?: { label: string } };
  updated?: { label: string };
  id?: { label: string };
}

export async function GET() {
  try {
    const pages = [1, 2, 3];
    const allReviews: any[] = [];

    for (const page of pages) {
      const url = `https://itunes.apple.com/rss/customerreviews/page=${page}/id=${APP_STORE_ID}/sortby=mostrecent/json`;
      const res = await fetch(url, { next: { revalidate: 3600 } });
      if (!res.ok) continue;
      const data = await res.json();
      const entries: AppStoreEntry[] = data?.feed?.entry || [];

      for (const e of entries) {
        if (!e["im:rating"]) continue;
        allReviews.push({
          id: e.id?.label || "",
          rating: parseInt(e["im:rating"]?.label || "0"),
          title: e.title?.label || "",
          content: e.content?.label || "",
          author: e.author?.name?.label || "Anonymous",
          date: e.updated?.label || "",
          store: "App Store",
        });
      }
    }

    // Stats
    const total = allReviews.length;
    const avgRating = total > 0 ? allReviews.reduce((s, r) => s + r.rating, 0) / total : 0;
    const distribution = [1, 2, 3, 4, 5].map((star) => ({
      star,
      count: allReviews.filter((r) => r.rating === star).length,
    }));

    return NextResponse.json({
      reviews: allReviews.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()),
      stats: { total, avgRating: Math.round(avgRating * 100) / 100, distribution },
    });
  } catch (error) {
    return NextResponse.json({ reviews: [], stats: { total: 0, avgRating: 0, distribution: [] } });
  }
}
