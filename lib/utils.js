import { twMerge } from "tailwind-merge";

export function cn(...inputs) {
  return twMerge(inputs.filter(Boolean).join(" "));
}

export function formatPrice(value, currency = "USD") {
  try {
    return new Intl.NumberFormat(undefined, {
      style: "currency",
      currency,
      maximumFractionDigits: 0,
    }).format(value);
  } catch {
    return `$${value}`;
  }
}

