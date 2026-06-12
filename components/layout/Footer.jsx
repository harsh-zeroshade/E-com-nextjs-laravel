export function Footer() {
  return (
    <footer className="border-t bg-white">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <p className="text-sm text-zinc-600">© {new Date().getFullYear()} Maison Éclat</p>
          <p className="text-sm text-zinc-600">Crafted with care.</p>
        </div>
      </div>
    </footer>
  );
}

