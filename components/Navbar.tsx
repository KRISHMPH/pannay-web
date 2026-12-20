"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, BookOpen, Upload } from "lucide-react";
import Logo from "./Logo";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-bg/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
<Link href="/" className="flex items-center">
  <img
    src="/pannay-primary-logo.svg"
    alt="Pannay.in"
    className="h-9 w-auto object-contain"
  />
</Link>


        {/* Desktop Nav */}
        <nav className="hidden items-center gap-6 text-sm font-medium text-slate-300 md:flex">
          <Link href="/explore" className="hover:text-accent">
            Explore
          </Link>
          <Link href="/library" className="flex items-center gap-1.5 hover:text-accent">
            <BookOpen className="h-4 w-4" />
            My Library
          </Link>
          <Link href="/seller" className="flex items-center gap-1.5 hover:text-accent">
            <Upload className="h-4 w-4" />
            Sell Notes
          </Link>
          <Link
            href="/login"
            className="rounded-lg bg-accent px-4 py-2 font-semibold text-bg transition hover:bg-accentDark"
          >
            Login
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          className="rounded-lg border border-border p-2 text-slate-200 md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Nav */}
      {open && (
        <div className="border-t border-border bg-card px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3 text-sm font-medium text-slate-200">
            <Link href="/explore" onClick={() => setOpen(false)} className="py-1.5 hover:text-accent">
              Explore Notes
            </Link>
            <Link href="/library" onClick={() => setOpen(false)} className="py-1.5 hover:text-accent">
              My Library
            </Link>
            <Link href="/seller" onClick={() => setOpen(false)} className="py-1.5 hover:text-accent">
              Sell Notes
            </Link>
            <Link
              href="/login"
              onClick={() => setOpen(false)}
              className="mt-1 rounded-lg bg-accent px-4 py-2.5 text-center font-semibold text-bg"
            >
              Login / Signup
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
