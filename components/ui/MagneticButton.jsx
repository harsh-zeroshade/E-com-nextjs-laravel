"use client";

export function MagneticButton({ children, ...props }) {
  return (
    <button
      {...props}
      className={`inline-flex items-center justify-center rounded-full px-5 py-2 text-sm font-medium transition-colors ${
        props.className || "bg-zinc-900 text-white hover:bg-zinc-800"
      }`}
    >
      {children}
    </button>
  );
}

