const badges = [
  { label: "Free shipping", icon: "🚚" },
  { label: "Easy returns", icon: "↩️" },
  { label: "Secure checkout", icon: "🔒" },
];

export function TrustBadges() {
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      {badges.map((b) => (
        <div key={b.label} className="rounded-2xl border bg-white p-4 text-center">
          <div className="text-lg">{b.icon}</div>
          <div className="mt-2 text-xs font-medium text-zinc-700">{b.label}</div>
        </div>
      ))}
    </div>
  );
}

