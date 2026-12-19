import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, BookOpen, FileText, Globe, ShieldCheck } from "lucide-react";
import { supabase } from "@/lib/supabase";

export const revalidate = 60;

export default async function NoteDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  // Try matching by slug first, then by id
  let { data: note } = await supabase
    .from("notes")
    .select("*")
    .eq("status", "approved")
    .eq("slug", slug)
    .maybeSingle();

  if (!note) {
    const res = await supabase
      .from("notes")
      .select("*")
      .eq("status", "approved")
      .eq("id", slug)
      .maybeSingle();
    note = res.data;
  }

  if (!note) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 space-y-8">
      <Link
        href="/explore"
        className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-accent"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Explore
      </Link>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        {/* Cover */}
        <div className="overflow-hidden rounded-2xl border border-border bg-card">
          <div className="flex aspect-[4/3] w-full items-center justify-center bg-bg">
            {note.cover_url ? (
              <img
                src={note.cover_url}
                alt={note.title}
                className="h-full w-full object-cover"
              />
            ) : (
              <BookOpen className="h-16 w-16 text-slate-600" />
            )}
          </div>
        </div>

        {/* Details */}
        <div className="flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="rounded-full border border-accent/30 bg-accent/10 px-3 py-1 font-semibold text-accent">
                {note.category}
              </span>
              <span className="rounded-full border border-border bg-card px-3 py-1 text-slate-300">
                {note.item_type}
              </span>
            </div>

            <h1 className="text-2xl font-extrabold text-slate-100 md:text-3xl">
              {note.title}
            </h1>

            <p className="text-sm leading-relaxed text-slate-400">
              {note.description ||
                "High-quality exam-focused study material curated for fast revision and clear concepts."}
            </p>

            <div className="grid grid-cols-2 gap-3 pt-2 text-xs text-slate-300">
              <div className="flex items-center gap-2 rounded-lg border border-border bg-card p-3">
                <FileText className="h-4 w-4 text-accent" />
                <span>{note.pages ? `${note.pages} Pages PDF` : "Digital PDF"}</span>
              </div>
              <div className="flex items-center gap-2 rounded-lg border border-border bg-card p-3">
                <Globe className="h-4 w-4 text-accent" />
                <span>{note.language || "Hindi + English"}</span>
              </div>
            </div>
          </div>

          <div className="space-y-3 rounded-2xl border border-border bg-card p-5">
            <div className="flex items-baseline justify-between">
              <span className="text-xs text-slate-400">One-time payment</span>
              <span className="text-3xl font-extrabold text-accent">
                ₹{note.price}
              </span>
            </div>

            <Link
              href={`/login?buy=${encodeURIComponent(note.id)}`}
              className="block w-full rounded-lg bg-accent py-3 text-center text-sm font-bold text-bg transition hover:bg-accentDark"
            >
              Buy Now — Instant PDF Access
            </Link>

            <p className="flex items-center justify-center gap-1.5 text-[11px] text-slate-500">
              <ShieldCheck className="h-3.5 w-3.5 text-accent" />
              Secure checkout via Razorpay • Private download link
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
