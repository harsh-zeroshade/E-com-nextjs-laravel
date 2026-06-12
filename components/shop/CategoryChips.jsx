export function CategoryChips({ categories = [] }) {
  return (
    <div className="rounded-2xl border bg-white p-5">
      <h3 className="text-sm font-semibold">Categories</h3>
      <div className="mt-4 flex flex-wrap gap-2">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            className="rounded-full border border-zinc-200 bg-white px-3 py-1 text-xs text-zinc-700 hover:bg-zinc-50"
          >
            {c}
          </button>
        ))}
      </div>
    </div>
  );
}

