import { CURRENCIES } from "../data/mockData";
import { Currency } from "../types";

export function formatPrice(amountInUSD: number, currency: Currency = "USD"): string {
  const config = CURRENCIES[currency] || CURRENCIES.USD;
  const converted = amountInUSD * config.rateFromUSD;

  if (currency === "NGN") {
    if (converted >= 1_000_000_000) {
      return `${config.symbol}${(converted / 1_000_000_000).toFixed(2)} Billion`;
    }
    if (converted >= 1_000_000) {
      return `${config.symbol}${(converted / 1_000_000).toFixed(1)} Million`;
    }
    return `${config.symbol}${Math.round(converted).toLocaleString()}`;
  }

  if (currency === "USD" || currency === "GBP" || currency === "EUR") {
    if (converted >= 1_000_000) {
      return `${config.symbol}${(converted / 1_000_000).toFixed(2)}M`;
    }
    if (converted >= 1_000) {
      return `${config.symbol}${(converted / 1_000).toFixed(0)}K`;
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
