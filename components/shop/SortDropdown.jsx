export function SortDropdown() {
  return (
    <div className="rounded-2xl border bg-white p-5">
      <h3 className="text-sm font-semibold">Sort</h3>
      <select className="mt-4 w-full rounded-xl border border-zinc-200 bg-white px-4 py-2 text-sm">
        <option>Featured</option>
        <option>Price: Low to High</option>
        <option>Price: High to Low</option>
      </select>
    </div>
  );
}

