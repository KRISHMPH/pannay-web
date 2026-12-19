export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 space-y-6 text-sm text-slate-300">
      <h1 className="text-3xl font-extrabold text-slate-100">Terms & Conditions</h1>
      <p className="text-xs text-slate-500">Last updated: December 2026</p>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-slate-100">1. Platform Usage</h2>
        <p className="text-slate-400">
          Pannay.in is a digital marketplace where students can buy and sell PDF study notes and
          books for personal educational use only.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-slate-100">2. Content & Copyright</h2>
        <p className="text-slate-400">
          Sellers confirm that uploaded PDFs are their original work or properly licensed. Pirated
          or copyrighted material will be removed immediately without payout.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-slate-100">3. Payments & Seller Payouts</h2>
        <p className="text-slate-400">
          All payments are processed securely via Razorpay. Sellers earn 80% of each completed
          sale, with a minimum payout request of ₹100 via UPI.
        </p>
      </section>
    </div>
  );
}
