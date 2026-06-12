const props = [
  { title: "Small-batch", desc: "Crafted in limited runs." },
  { title: "Thoughtful scents", desc: "Balanced notes you’ll love." },
  { title: "Gift-ready", desc: "Beautifully packaged." },
  { title: "Fast shipping", desc: "Delivered with care." },
];

export function ValueProps() {
  return (
    <section className="px-4 py-12">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {props.map((p) => (
            <div key={p.title} className="rounded-2xl border bg-white p-5">
              <h3 className="text-sm font-semibold">{p.title}</h3>
              <p className="mt-2 text-sm text-zinc-600">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

