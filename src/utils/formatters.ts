import { CURRENCIES } from "../data/mockData";
import { Currency } from "../types";

export function formatPrice(amountInUSD: number, currency: Currency = "NGN"): string {
  const config = CURRENCIES[currency] || CURRENCIES.NGN;
  const converted = amountInUSD * config.rateFromUSD;

  if (currency === "NGN") {
    if (converted >= 1_000_000_000) {
      const formatted = (converted / 1_000_000_000).toFixed(2).replace(/\.00$/, "");
      return `${config.symbol}${formatted} Billion`;
    }
    if (converted >= 1_000_000) {
      const formatted = (converted / 1_000_000).toFixed(1).replace(/\.0$/, "");
      return `${config.symbol}${formatted} Million`;
    }
    return `${config.symbol}${Math.round(converted).toLocaleString()}`;
  }

  if (currency === "USD" || currency === "GBP" || currency === "EUR") {
    if (converted >= 1_000_000) {
      return `${config.symbol}${(converted / 1_000_000).toFixed(2)}M`;
    }
  }

  return `${config.symbol}${Math.round(converted).toLocaleString()}`;
}

export function formatNumber(num: number): string {
  return num.toLocaleString();
}

export function formatSqftToSqm(sqft: number): string {
  const sqm = Math.round(sqft * 0.092903);
  return `${sqft.toLocaleString()} sq ft (${sqm.toLocaleString()} m²)`;
}
