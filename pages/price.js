// "Item total: $39.98" -> 3998. Cents keep the sums exact.
export function toPrice(text) {
  const match = text.match(/\$(\d+)\.(\d{2})/);
  if (!match) throw new Error(`No price in: ${text}`);
  return Number(match[1]) * 100 + Number(match[2]);
}
