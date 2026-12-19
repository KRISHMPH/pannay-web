import { Mail, Instagram, MapPin } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold text-slate-100">Contact Us</h1>
        <p className="mt-2 text-sm text-slate-400">
          Kisi bhi payment issue, download problem, ya seller query ke liye humse sampark karein.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <a
          href="mailto:krish4cpr@gmail.com"
          className="rounded-xl border border-border bg-card p-5 transition hover:border-accent"
        >
          <Mail className="h-5 w-5 text-accent" />
          <h2 className="mt-3 text-sm font-bold text-slate-100">Email Support</h2>
          <p className="mt-1 text-xs text-slate-400">krish4cpr@gmail.com</p>
        </a>

        <a
          href="https://instagram.com/Real3rd"
          target="_blank"
          rel="noreferrer"
          className="rounded-xl border border-border bg-card p-5 transition hover:border-accent"
        >
          <Instagram className="h-5 w-5 text-accent" />
          <h2 className="mt-3 text-sm font-bold text-slate-100">Instagram</h2>
          <p className="mt-1 text-xs text-slate-400">@Real3rd</p>
        </a>
      </div>

      <div className="rounded-xl border border-border bg-card p-5 flex items-start gap-3">
        <MapPin className="h-5 w-5 text-accent shrink-0 mt-0.5" />
        <div className="text-xs text-slate-400 space-y-1">
          <p className="text-sm font-bold text-slate-100">Operating Location</p>
          <p>Saran, Bihar, India</p>
          <p>Response time: usually within 24 hours.</p>
        </div>
      </div>
    </div>
  );
}
