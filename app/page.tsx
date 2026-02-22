"use client";
import { useEffect, useState } from "react";

interface Review {
  id: string;
  rating: number;
  title: string;
  content: string;
  author: string;
  date: string;
  store: string;
}

interface Stats {
  total: number;
  avgRating: number;
  distribution: { star: number; count: number }[];
}

const Stars = ({ rating }: { rating: number }) => (
  <span className="text-yellow-400">{"★".repeat(rating)}{"☆".repeat(5 - rating)}</span>
);

export default function Home() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [stats, setStats] = useState<Stats | null>(null);
  const [filter, setFilter] = useState(0);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/reviews")
      .then((r) => r.json())
      .then((data) => {
        setReviews(data.reviews);
        setStats(data.stats);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const filtered = reviews.filter((r) => {
    if (filter > 0 && r.rating !== filter) return false;
    if (search && !r.title.toLowerCase().includes(search.toLowerCase()) && !r.content.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const maxDist = Math.max(...(stats?.distribution?.map((d) => d.count) || [1]));

  return (
    <main className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-2">📱 App Review Tracker</h1>
      <p className="text-gray-400 mb-8">Shinobi Japanese - App Store Reviews</p>

      {loading ? (
        <div className="text-center py-20 text-gray-400">Loading reviews...</div>
      ) : (
        <>
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <div className="bg-gray-900 rounded-xl p-6 border border-gray-800">
              <div className="text-gray-400 text-sm">Average Rating</div>
              <div className="text-4xl font-bold text-yellow-400">{stats?.avgRating || 0}</div>
              <Stars rating={Math.round(stats?.avgRating || 0)} />
            </div>
            <div className="bg-gray-900 rounded-xl p-6 border border-gray-800">
              <div className="text-gray-400 text-sm">Total Reviews</div>
              <div className="text-4xl font-bold">{stats?.total || 0}</div>
              <div className="text-gray-500 text-sm">from App Store RSS</div>
            </div>
            <div className="bg-gray-900 rounded-xl p-6 border border-gray-800">
              <div className="text-gray-400 text-sm">Rating Distribution</div>
              <div className="space-y-1 mt-2">
                {stats?.distribution?.reverse().map((d) => (
                  <div key={d.star} className="flex items-center gap-2 text-sm">
                    <span className="w-4">{d.star}</span>
                    <div className="flex-1 bg-gray-800 rounded-full h-3">
                      <div
                        className="bg-yellow-400 rounded-full h-3 transition-all"
                        style={{ width: `${(d.count / maxDist) * 100}%` }}
                      />
                    </div>
                    <span className="w-8 text-right text-gray-400">{d.count}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-3 mb-6">
            <input
              type="text"
              placeholder="Search reviews..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-blue-500"
            />
            <div className="flex gap-1">
              {[0, 1, 2, 3, 4, 5].map((s) => (
                <button
                  key={s}
                  onClick={() => setFilter(s)}
                  className={`px-3 py-2 rounded-lg text-sm ${
                    filter === s ? "bg-blue-600" : "bg-gray-800 hover:bg-gray-700"
                  }`}
                >
                  {s === 0 ? "All" : `${s}★`}
                </button>
              ))}
            </div>
            <span className="text-gray-400 text-sm self-center">{filtered.length} reviews</span>
          </div>

          {/* Reviews List */}
          <div className="space-y-3">
            {filtered.map((r) => (
              <div key={r.id} className="bg-gray-900 rounded-xl p-5 border border-gray-800">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <Stars rating={r.rating} />
                    <span className="font-semibold">{r.title}</span>
                  </div>
                  <span className="text-gray-500 text-sm">
                    {new Date(r.date).toLocaleDateString()}
                  </span>
                </div>
                <p className="text-gray-300 text-sm mb-2">{r.content}</p>
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <span>{r.author}</span>
                  <span>·</span>
                  <span className="bg-gray-800 px-2 py-0.5 rounded">{r.store}</span>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </main>
  );
}
