import Link from "next/link";
import { ArrowRight, BookOpen, ShieldCheck, Zap, IndianRupee } from "lucide-react";
import { supabase } from "@/lib/supabase";

export const revalidate = 60;

const CATEGORIES = [
  "SSC CGL",
  "UPSC / CDS",
  "Agniveer",
  "Railway",
  "State Police",
  "Banking",
  "College B.Sc / B.Tech",
  "Self-Help Books",
];

export default async function HomePage() {
  const { data: notes } = await supabase
    .from("notes")
    .select("id, slug, title, category, item_type, price, pages, language, cover_url")
    .eq("status", "approved")
    .order("created_at", { ascending: false })
    .limit(8);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 space-y-16">
      {/* Hero Section */}
      <section className="rounded-2xl border border-border bg-card/70 px-6 py-12 text-center md:px-12 md:py-16">
        <span className="inline-block rounded-full border border-accent/30 bg-accent/10 px-3.5 py-1 text-xs font-semibold text-accent">
          Student-Powered Digital Marketplace
        </span>
        <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-100 md:text-5xl">
          Exam-Focused Notes & Books{" "}
          <span className="text-accent">Starting at ₹9</span>
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-sm text-slate-400 md:text-base">
          Buy verified handwritten & typed PDF notes for SSC, UPSC, Agniveer, Railway,
          and more — or upload your own notes and earn 80% on every sale.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/explore"
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-bold text-bg transition hover:bg-accentDark"
          >
            Explore Notes
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/seller"
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-bg px-6 py-3 text-sm font-semibold text-slate-100 transition hover:border-accent hover:text-accent"
          >
            Sell Your Notes (80% Cut)
          </Link>
        </div>

        {/* Trust Badges */}
        <div className="mt-10 grid grid-cols-1 gap-4 border-t border-border pt-6 text-xs text-slate-400 sm:grid-cols-3">
          <div className="flex items-center justify-center gap-2">
            <ShieldCheck className="h-4 w-4 text-accent" />
            Secure Private PDF Downloads
          </div>
          <div className="flex items-center justify-center gap-2">
            <Zap className="h-4 w-4 text-accent" />
            Instant Access via Razorpay
          </div>
          <div className="flex items-center justify-center gap-2">
            <IndianRupee className="h-4 w-4 text-accent" />
            Affordable Pricing from ₹9
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-slate-100">Browse by Category</h2>
        <div className="flex flex-wrap gap-2.5">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat}
              href={`/explore?category=${encodeURIComponent(cat)}`}
              className="rounded-lg border border-border bg-card px-4 py-2 text-sm text-slate-300 transition hover:border-accent hover:text-accent"
            >
              {cat}
            </Link>
          ))}
        </div>
      </section>

      {/* Latest Approved Notes */}
      <section className="space-y-5">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-100">Latest Notes & Books</h2>
          <Link href="/explore" className="text-sm font-medium text-accent hover:underline">
            View All →
          </Link>
        </div>

        {!notes || notes.length === 0 ? (
          <div className="rounded-xl border border-dashed border-border bg-card/40 p-10 text-center">
            <BookOpen className="mx-auto h-8 w-8 text-slate-500" />
            <p className="mt-3 text-sm text-slate-400">
              Abhi koi approved note live nahi hai. Pehla note upload karke sell shuru karo!
            </p>
            <Link
              href="/seller"
              className="mt-4 inline-block rounded-lg bg-accent px-4 py-2 text-xs font-bold text-bg hover:bg-accentDark"
            >
              Upload First Note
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
                <div className="aspect-[4/3] w-full bg-bg flex items-center justify-center overflow-hidden">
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
                <div className="p-4 space-y-2">
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span className="truncate">{note.category}</span>
                    <span className="rounded bg-bg px-2 py-0.5 text-[11px] border border-border">
                      {note.item_type}
                    </span>
                  </div>
                  <h3 className="line-clamp-2 text-sm font-semibold text-slate-100 group-hover:text-accent">
                    {note.title}
                  </h3>
                  <div className="flex items-center justify-between pt-2">
                    <span className="text-base font-extrabold text-accent">₹{note.price}</span>
                    <span className="text-xs text-slate-500">
                      {note.pages ? `${note.pages} pages` : note.language}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
