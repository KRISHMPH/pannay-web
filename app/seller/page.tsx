"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Upload, CheckCircle2, Loader2, FileText } from "lucide-react";
import { supabase } from "@/lib/supabase";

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

type MyNote = {
  id: string;
  title: string;
  category: string;
  price: number;
  status: string;
  sales_count: number;
};

export default function SellerPage() {
  const router = useRouter();
  const [userId, setUserId] = useState<string | null>(null);
  const [myNotes, setMyNotes] = useState<MyNote[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [msg, setMsg] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [itemType, setItemType] = useState<"Notes" | "Book">("Notes");
  const [price, setPrice] = useState("29");
  const [pages, setPages] = useState("");
  const [language, setLanguage] = useState("Hindi + English");
  const [description, setDescription] = useState("");
  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [coverFile, setCoverFile] = useState<File | null>(null);

  useEffect(() => {
    async function init() {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) {
        router.push("/login");
        return;
      }
      setUserId(user.id);
      await fetchMyNotes(user.id);
      setLoading(false);
    }
    init();
  }, [router]);

  async function fetchMyNotes(uid: string) {
    const { data } = await supabase
      .from("notes")
      .select("id, title, category, price, status, sales_count")
      .eq("seller_id", uid)
      .order("created_at", { ascending: false });
    setMyNotes(data || []);
  }

  async function handleUpload(e: React.FormEvent) {
    e.preventDefault();
    if (!userId || !pdfFile) {
      setMsg({ type: "err", text: "Please select a PDF file." });
      return;
    }
    setSubmitting(true);
    setMsg(null);

    try {
      const timestamp = Date.now();
      const safeSlug = title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");
      const slug = `${safeSlug}-${timestamp.toString().slice(-4)}`;

      // 1. Upload PDF to private bucket
      const pdfPath = `${userId}/${timestamp}-${pdfFile.name.replace(/\s+/g, "_")}`;
      const { error: pdfErr } = await supabase.storage
        .from("pannay-pdfs")
        .upload(pdfPath, pdfFile, { contentType: "application/pdf" });
      if (pdfErr) throw pdfErr;

      // 2. Upload optional cover image to public bucket
      let coverUrl: string | null = null;
      if (coverFile) {
        const coverPath = `${userId}/${timestamp}-${coverFile.name.replace(/\s+/g, "_")}`;
        const { error: covErr } = await supabase.storage
          .from("thumbnails")
          .upload(coverPath, coverFile);
        if (covErr) throw covErr;

        const { data: pub } = supabase.storage
          .from("thumbnails")
          .getPublicUrl(coverPath);
        coverUrl = pub.publicUrl;
      }

      // 3. Save record in notes table (status: pending for admin approval)
      const { error: dbErr } = await supabase.from("notes").insert({
        seller_id: userId,
        slug,
        title: title.trim(),
        category,
        item_type: itemType,
        price: Math.max(9, parseInt(price, 10) || 9),
        pages: pages ? parseInt(pages, 10) : null,
        language,
        description: description.trim(),
        cover_url: coverUrl,
        pdf_path: pdfPath,
        status: "pending",
      });
      if (dbErr) throw dbErr;

      setMsg({
        type: "ok",
        text: "Note uploaded! Admin approval ke baad ye marketplace par live ho jayega.",
      });
      setTitle("");
      setPages("");
      setDescription("");
      setPdfFile(null);
      setCoverFile(null);
      await fetchMyNotes(userId);
    } catch (err: any) {
      setMsg({ type: "err", text: err.message || "Upload failed." });
    }
    setSubmitting(false);
  }

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-accent" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 space-y-10">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-100 md:text-3xl">
          Seller Dashboard
        </h1>
        <p className="mt-1 text-sm text-slate-400">
          Apne handwritten ya typed PDF notes upload karo aur har sale par 80% kamao.
        </p>
      </div>

      {/* Upload Form */}
      <form
        onSubmit={handleUpload}
        className="rounded-2xl border border-border bg-card p-6 space-y-5"
      >
        <h2 className="flex items-center gap-2 text-lg font-bold text-slate-100">
          <Upload className="h-5 w-5 text-accent" />
          Upload New Note / Book
        </h2>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="md:col-span-2">
            <label className="mb-1.5 block text-xs text-slate-300">Title *</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. SSC CGL Quant Short Tricks (Complete)"
              className="w-full rounded-lg border border-border bg-bg px-3.5 py-2.5 text-sm text-slate-100 outline-none focus:border-accent"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs text-slate-300">Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full rounded-lg border border-border bg-bg px-3.5 py-2.5 text-sm text-slate-100 outline-none focus:border-accent"
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-xs text-slate-300">Type</label>
            <select
              value={itemType}
              onChange={(e) => setItemType(e.target.value as "Notes" | "Book")}
              className="w-full rounded-lg border border-border bg-bg px-3.5 py-2.5 text-sm text-slate-100 outline-none focus:border-accent"
            >
              <option value="Notes">Notes</option>
              <option value="Book">Book</option>
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-xs text-slate-300">Price (₹, min 9) *</label>
            <input
              type="number"
              required
              min={9}
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="w-full rounded-lg border border-border bg-bg px-3.5 py-2.5 text-sm text-slate-100 outline-none focus:border-accent"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs text-slate-300">Total Pages</label>
            <input
              type="number"
              min={1}
              value={pages}
              onChange={(e) => setPages(e.target.value)}
              placeholder="e.g. 45"
              className="w-full rounded-lg border border-border bg-bg px-3.5 py-2.5 text-sm text-slate-100 outline-none focus:border-accent"
            />
          </div>

          <div className="md:col-span-2">
            <label className="mb-1.5 block text-xs text-slate-300">Language</label>
            <input
              type="text"
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="w-full rounded-lg border border-border bg-bg px-3.5 py-2.5 text-sm text-slate-100 outline-none focus:border-accent"
            />
          </div>

          <div className="md:col-span-2">
            <label className="mb-1.5 block text-xs text-slate-300">Description</label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Kya topics covered hain, kis exam ke liye best hai..."
              className="w-full rounded-lg border border-border bg-bg px-3.5 py-2.5 text-sm text-slate-100 outline-none focus:border-accent"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs text-slate-300">PDF File *</label>
            <input
              type="file"
              required
              accept="application/pdf"
              onChange={(e) => setPdfFile(e.target.files?.[0] || null)}
              className="w-full rounded-lg border border-border bg-bg p-2 text-xs text-slate-300"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs text-slate-300">
              Cover Image (Optional)
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setCoverFile(e.target.files?.[0] || null)}
              className="w-full rounded-lg border border-border bg-bg p-2 text-xs text-slate-300"
            />
          </div>
        </div>

        {msg && (
          <div
            className={`flex items-center gap-2 rounded-lg border px-3.5 py-2.5 text-xs ${
              msg.type === "ok"
                ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-300"
                : "border-red-500/40 bg-red-500/10 text-red-300"
            }`}
          >
            {msg.type === "ok" && <CheckCircle2 className="h-4 w-4 shrink-0" />}
            {msg.text}
          </div>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-2.5 text-sm font-bold text-bg transition hover:bg-accentDark disabled:opacity-60"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Uploading...
            </>
          ) : (
            <>
              <Upload className="h-4 w-4" />
              Submit for Review
            </>
          )}
        </button>
      </form>

      {/* My Uploads List */}
      <div className="space-y-4">
        <h2 className="text-lg font-bold text-slate-100">My Uploaded Notes</h2>
        {myNotes.length === 0 ? (
          <p className="text-sm text-slate-500">Abhi tak koi note upload nahi kiya hai.</p>
        ) : (
          <div className="space-y-3">
            {myNotes.map((n) => (
              <div
                key={n.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-card p-4"
              >
                <div className="flex items-center gap-3">
                  <FileText className="h-5 w-5 text-accent" />
                  <div>
                    <p className="text-sm font-semibold text-slate-100">{n.title}</p>
                    <p className="text-xs text-slate-400">
                      {n.category} • ₹{n.price} • {n.sales_count || 0} sales
                    </p>
                  </div>
                </div>
                <span
                  className={`rounded-full px-3 py-1 text-[11px] font-semibold capitalize ${
                    n.status === "approved"
                      ? "bg-emerald-500/15 text-emerald-300"
                      : n.status === "rejected"
                      ? "bg-red-500/15 text-red-300"
                      : "bg-amber-500/15 text-amber-300"
                  }`}
                >
                  {n.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
