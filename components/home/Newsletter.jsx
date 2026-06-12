export function Newsletter() {
  return (
    <section className="px-4 pb-16 pt-6">
      <div className="mx-auto max-w-6xl rounded-3xl border bg-white p-8">
        <h2 className="text-2xl font-semibold">Join the newsletter</h2>
        <p className="mt-2 text-zinc-600">Get early access to new drops and exclusive offers.</p>
        <form className="mt-6 flex flex-col gap-3 sm:flex-row">
          <input
            type="email"
            placeholder="Email address"
            className="w-full flex-1 rounded-full border border-zinc-200 bg-white px-5 py-3 text-sm outline-none focus:border-zinc-300"
          />
          <button
            type="button"
            className="rounded-full bg-zinc-900 px-6 py-3 text-sm font-medium text-white hover:bg-zinc-800"
          >
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
}

