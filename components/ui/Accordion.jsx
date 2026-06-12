"use client";

export function Accordion({ items = [] }) {
  return (
    <div className="space-y-3">
      {items.map((it) => (
        <div key={it.title} className="rounded-2xl border bg-white p-4">
          <div className="text-sm font-semibold">{it.title}</div>
          {it.content ? <div className="mt-2 text-sm text-zinc-600">{it.content}</div> : null}
        </div>
      ))}
    </div>
  );
}

