export function Testimonials() {
  return (
    <section className="px-4 py-12">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-2xl font-semibold">Loved by customers</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {[
            { q: "Smells incredible and lasts!" },
            { q: "Beautiful packaging—perfect gift." },
            { q: "Elegant scent without being overpowering." },
          ].map((t, idx) => (
            <div key={idx} className="rounded-2xl border bg-white p-5">
              <p className="text-sm text-zinc-700">“{t.q}”</p>
              <div className="mt-4 text-xs font-medium text-zinc-500">— Verified purchase</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

