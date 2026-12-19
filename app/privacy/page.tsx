export default function RefundPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 space-y-6 text-sm text-slate-300">
      <h1 className="text-3xl font-extrabold text-slate-100">Refund Policy</h1>
      <p className="text-xs text-slate-500">Last updated: December 2026</p>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-slate-100">Digital Products</h2>
        <p className="text-slate-400">
          Because Pannay.in sells instant-download digital PDF notes and books, all sales are
          generally final once the file has been delivered to your Library.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-slate-100">Exceptions</h2>
        <p className="text-slate-400">
          If you were charged twice, received a corrupted/blank PDF, or paid without receiving
          access, email krish4cpr@gmail.com within 48 hours with your payment ID for a refund or
          replacement.
        </p>
      </section>
    </div>
  );
}
