import Link from "next/link";
import Logo from "./Logo";
import { Mail, Instagram, Send, Youtube } from "lucide-react";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-card/50">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 py-10 md:grid-cols-4">
        {/* Brand */}
        <div className="space-y-3">
          <Logo />
          <p className="text-sm text-slate-400">
            Student digital marketplace for exam-focused notes & books starting at ₹9.
          </p>
        </div>

        {/* Quick Links */}
        <div className="space-y-2.5 text-sm">
          <h4 className="font-semibold text-slate-100">Marketplace</h4>
          <ul className="space-y-2 text-slate-400">
            <li><Link href="/" className="hover:text-accent">Home</Link></li>
            <li><Link href="/explore" className="hover:text-accent">All Notes</Link></li>
            <li><Link href="/seller" className="hover:text-accent">Sell Notes</Link></li>
            <li><Link href="/library" className="hover:text-accent">My Library</Link></li>
          </ul>
        </div>

        {/* Policies */}
        <div className="space-y-2.5 text-sm">
          <h4 className="font-semibold text-slate-100">Legal</h4>
          <ul className="space-y-2 text-slate-400">
            <li><Link href="/terms" className="hover:text-accent">Terms & Conditions</Link></li>
            <li><Link href="/privacy" className="hover:text-accent">Privacy Policy</Link></li>
            <li><Link href="/refund" className="hover:text-accent">Refund Policy</Link></li>
            <li><Link href="/contact" className="hover:text-accent">Contact Us</Link></li>
          </ul>
        </div>

        {/* Contact & Social */}
        <div className="space-y-3 text-sm">
          <h4 className="font-semibold text-slate-100">Connect With Us</h4>
          <a
            href="mailto:krish4cpr@gmail.com"
            className="flex items-center gap-2 text-slate-400 hover:text-accent"
          >
            <Mail className="h-4 w-4 text-accent" />
            krish4cpr@gmail.com
          </a>
          <div className="flex items-center gap-3 pt-1">
            <a
              href="https://instagram.com/Real3rd"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="rounded-lg border border-border bg-bg p-2 text-slate-300 hover:border-accent hover:text-accent"
            >
              <Instagram className="h-4 w-4" />
            </a>
            <a
              href="https://t.me/"
              target="_blank"
              rel="noreferrer"
              aria-label="Telegram"
              className="rounded-lg border border-border bg-bg p-2 text-slate-300 hover:border-accent hover:text-accent"
            >
              <Send className="h-4 w-4" />
            </a>
            <a
              href="https://youtube.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="YouTube"
              className="rounded-lg border border-border bg-bg p-2 text-slate-300 hover:border-accent hover:text-accent"
            >
              <Youtube className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-border py-4 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} Pannay.in — All rights reserved.
      </div>
    </footer>
  );
}
