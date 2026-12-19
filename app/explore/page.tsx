import Link from "next/link";
import { BookOpen, Search } from "lucide-react";
import { supabase } from "@/lib/supabase";

export const revalidate = 30;

const CATEGORIES = [
  "All",
  "SSC CGL",
  "UPSC / CDS",
  "Agniveer",
  "Railway",
  "State Police",
  "Banking",
  "College B.Sc / B.Tech",
  "Self-Help Books",
];

export default async function ExplorePage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; category?: string }>;
}) {
  const { q = "", category = "All" } = await searchParams;

  let query = supabase
    .from("notes")
    .select("id, slug, title, category, item_type, price, pages, language, cover_url")
    .eq("status", "approved")
    .order("created_at", { ascending: false });

  if (category && category !== "All") {
    query = query.eq("category", category);
  }
  if (q.trim()) {
    query = query.ilike("title", `%${q.trim()}%`);
  }

  const { data: notes } = await query;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 space-y-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-100 md:text-3xl">
            Explore Notes & Books
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Verified PDF study material starting at ₹9
          </p>
        </div>

        {/* Search Form */}
        <form action="/explore" method="GET" className="relative w-full md:w-80">
          {category !== "All" && (
            <input type="hidden" name="category" value={category} />
          )}
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
          <input
            type="text"
            name="q"
            defaultValue={q}
            placeholder="Search notes (e.g. Quant, Polity)..."
            className="w-full rounded-lg border border-border bg-card py-2.5 pl-9 pr-4 text-sm text-slate-100 outline-none focus:border-accent"
          />
        </form>
      </div>

      {/* Category Chips */}
      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => {
          const active = category === cat;
          const href =
            cat === "All"
              ? q
                ? `/explore?q=${encodeURIComponent(q)}`
                : "/explore"
              : `/explore?category=${encodeURIComponent(cat)}${
                  q ? `&q=${encodeURIComponent(q)}` : ""
                }`;
          return (
            <Link
              key={cat}
              href={href}
              className={`rounded-lg border px-3.5 py-1.5 text-xs font-medium transition ${
                active
                  ? "border-accent bg-accent text-bg font-bold"
                  : "border-border bg-card text-slate-300 hover:border-accent hover:text-accent"
              }`}
            >
              {cat}
            </Link>
          );
        })}
      </div>

      {/* Results Grid */}
      {!notes || notes.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border bg-card/40 p-12 text-center">
          <BookOpen className="mx-auto h-9 w-9 text-slate-500" />
          <p className="mt-3 text-sm text-slate-400">
            Is search ya category mein abhi koi note nahi mila.
          </p>
          <Link
            href="/explore"
            className="mt-4 inline-block text-xs font-semibold text-accent hover:underline"
          >
            Clear filters
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {notes.map((note) => (
            <Link
              key={note.id}
              href={`/notes/${note.slug || note.id}`}
              className="group overflow-hidden rounded-xl border border-border bg-card transition hover:border-accent/60"
            >
              <div className="flex aspect-[4/3] w-full items-center justify-center overflow-hidden bg-bg">
                {note.cover_url ? (
                  <img
                    src={note.cover_url}
                    alt={note.title}
                    className="h-full w-full object-cover transition group-hover:scale-105"
                  />
                ) : (
                  <BookOpen className="h-10 w-10 text-slate-600" />
                )}
              </div>
              <div className="space-y-2 p-4">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span className="truncate">{note.category}</span>
                  <span className="rounded border border-border bg-bg px-2 py-0.5 text-[11px]">
                    {note.item_type}
                  </span>
                </div>
                <h3 className="line-clamp-2 text-sm font-semibold text-slate-100 group-hover:text-accent">
                  {note.title}
                </h3>
                <div className="flex items-center justify-between pt-2">
                  <span className="text-base font-extrabold text-accent">
                    ₹{note.price}
                  </span>
                  <span className="text-xs text-slate-500">
                    {note.pages ? `${note.pages} pages` : note.language}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
