export function Filters() {
  return (
    <div className="rounded-2xl border bg-white p-5">
      <h3 className="text-sm font-semibold">Filters</h3>
      <div className="mt-4 space-y-3">
        <label className="flex items-center justify-between gap-4 text-sm text-zinc-700">
          <span>Floral</span>
          <input type="checkbox" className="h-4 w-4" />
        </label>
        <label className="flex items-center justify-between gap-4 text-sm text-zinc-700">
          <span>Fresh</span>
          <input type="checkbox" className="h-4 w-4" />
        </label>
        <label className="flex items-center justify-between gap-4 text-sm text-zinc-700">
          <span>Gift-ready</span>
          <input type="checkbox" className="h-4 w-4" />
        </label>
      </div>
    </div>
  );
}

