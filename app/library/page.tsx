"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { BookOpen, Download, Loader2, LogOut } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";

type PurchasedNote = {
  id: string;
  note_id: string;
  amount: number;
  created_at: string;
  notes: {
    id: string;
    title: string;
    category: string;
    item_type: string;
    cover_url: string | null;
  } | null;
};

export default function LibraryPage() {
  const router = useRouter();
  const [userId, setUserId] = useState<string | null>(null);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [orders, setOrders] = useState<PurchasedNote[]>([]);
  const [loading, setLoading] = useState(true);
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        router.push("/login");
        return;
      }

      setUserId(user.id);
      setUserEmail(user.email || null);

      const { data } = await supabase
        .from("orders")
        .select(
          "id, note_id, amount, created_at, notes ( id, title, category, item_type, cover_url )"
        )
        .eq("buyer_id", user.id)
        .eq("status", "paid")
        .order("created_at", { ascending: false });

      setOrders((data as unknown as PurchasedNote[]) || []);
      setLoading(false);
    }
    load();
  }, [router]);

  async function handleDownload(noteId: string) {
    if (!userId) return;
    setDownloadingId(noteId);
    try {
      const res = await fetch("/api/notes/download", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ noteId, buyerId: userId }),
      });
      const data = await res.json();
      if (data.url) {
        window.open(data.url, "_blank", "noopener,noreferrer");
      } else {
        alert(data.error || "Download link generate nahi ho paya.");
      }
    } catch {
      alert("Network error. Please try again.");
    }
    setDownloadingId(null);
  }

  async function handleLogout() {
    await supabase.auth.signOut();
    router.push("/");
    router.refresh();
  }

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-accent" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-5">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-100 md:text-3xl">
            My Library
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Logged in as <span className="text-slate-200">{userEmail}</span>
          </p>
        </div>

        <button
          onClick={handleLogout}
          className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2 text-xs font-semibold text-slate-300 hover:border-red-500/50 hover:text-red-400"
        >
          <LogOut className="h-4 w-4" />
          Logout
        </button>
      </div>

      {orders.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border bg-card/40 p-12 text-center">
          <BookOpen className="mx-auto h-10 w-10 text-slate-500" />
          <p className="mt-3 text-sm text-slate-400">
            Aapne abhi tak koi note purchase nahi kiya hai.
          </p>
          <Link
            href="/explore"
            className="mt-5 inline-block rounded-lg bg-accent px-5 py-2.5 text-xs font-bold text-bg hover:bg-accentDark"
          >
            Explore Notes
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {orders.map((order) => {
            const note = order.notes;
            if (!note) return null;
            return (
              <div
                key={order.id}
                className="overflow-hidden rounded-xl border border-border bg-card"
              >
                <div className="flex aspect-[16/10] w-full items-center justify-center bg-bg overflow-hidden">
                  {note.cover_url ? (
                    <img
                      src={note.cover_url}
                      alt={note.title}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <BookOpen className="h-10 w-10 text-slate-600" />
                  )}
                </div>
                <div className="p-4 space-y-3">
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span>{note.category}</span>
                    <span className="rounded border border-border bg-bg px-2 py-0.5 text-[11px]">
                      {note.item_type}
                    </span>
                  </div>
                  <h3 className="line-clamp-2 text-sm font-semibold text-slate-100">
                    {note.title}
                  </h3>
                  <button
                    onClick={() => handleDownload(note.id)}
                    disabled={downloadingId === note.id}
                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-accent py-2.5 text-xs font-bold text-bg transition hover:bg-accentDark disabled:opacity-60"
                  >
                    {downloadingId === note.id ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Generating link...
                      </>
                    ) : (
                      <>
                        <Download className="h-4 w-4" />
                        Download PDF
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
