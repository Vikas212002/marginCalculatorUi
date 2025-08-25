export function adjustToLotSize(quantity, lotSize) {
  const q = Number(quantity) || 0;
  const l = Number(lotSize) || 1;
  if (l <= 0) return q;
  return Math.round(q / l) * l;
}