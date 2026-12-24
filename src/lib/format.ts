const dateFormatter = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "short",
  day: "numeric",
  timeZone: "UTC",
});

const currencyFormatters = new Map<string, Intl.NumberFormat>();

export function formatDate(value: string) {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "—";
  }

  return dateFormatter.format(date);
}

export function formatAmount(amount: string | number, currency = "usd") {
  const currencyCode = (currency || "usd").toUpperCase();
  const value = typeof amount === "number" ? amount : Number(amount);

  if (!Number.isFinite(value)) {
    return `${amount} ${currencyCode}`;
  }

  try {
    let formatter = currencyFormatters.get(currencyCode);

    if (!formatter) {
      formatter = new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: currencyCode,
      });
      currencyFormatters.set(currencyCode, formatter);
    }

    return formatter.format(value);
  } catch {
    return `${value.toFixed(2)} ${currencyCode}`;
  }
}
