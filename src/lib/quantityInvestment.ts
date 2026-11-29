export interface AmountRange {
  min: number;
  max: number;
}

export interface QuantityOption {
  qty: number;
  amount: number;
}

export function getQuantityRanges(buyPrice: number): AmountRange[] {
  if (buyPrice >= 10000) {
    return [
      { min: 40000, max: 52500 },
      { min: 50000, max: 62500 },
    ];
  }
  if (buyPrice >= 7500) {
    return [
      { min: 40000, max: 50000 },
      { min: 50000, max: 60000 },
    ];
  }
  if (buyPrice >= 5000) {
    return [
      { min: 40000, max: 47500 },
      { min: 50000, max: 57500 },
    ];
  }
  if (buyPrice >= 2500) {
    return [
      { min: 42500, max: 46000 },
      { min: 52500, max: 56000 },
    ];
  }
  if (buyPrice >= 1000) {
    return [
      { min: 40000, max: 43000 },
      { min: 50000, max: 53000 },
    ];
  }
  return [
    { min: 40000, max: 41000 },
    { min: 50000, max: 51000 },
  ];
}

export function getQuantityOptions(
  buyPrice: number,
  range: AmountRange,
): QuantityOption[] {
  if (!Number.isFinite(buyPrice) || buyPrice <= 0) return [];

  const minQty = Math.ceil(range.min / buyPrice);
  const maxQty = Math.floor(range.max / buyPrice);
  const options: QuantityOption[] = [];
  for (let qty = minQty; qty <= maxQty; qty++) {
    options.push({ qty, amount: parseFloat((qty * buyPrice).toFixed(2)) });
  }
  return options;
}

export function getSuggestedQuantityInvestment(
  buyPrice: number | null | undefined,
): QuantityOption | null {
  if (buyPrice == null || !Number.isFinite(buyPrice) || buyPrice <= 0) {
    return null;
  }
  const lowerRange = getQuantityRanges(buyPrice)[0];
  return getQuantityOptions(buyPrice, lowerRange)[0] ?? null;
}