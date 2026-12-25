/** Real Decreto 1013/2026: €1 286 в месяц при 14 выплатах, €18 004 в год. */
export const SMI_PAYMENT = 1286;
export const SMI_MONTH = 18004 / 12;

/** Доля SMI: 200% на заявителя, 75% на первого члена семьи, 25% на каждого следующего. */
export function dnvThreshold(base: number, family: number) {
  const share = 2 + (family > 0 ? 0.75 : 0) + Math.max(0, family - 1) * 0.25;
  return Math.ceil(Number((base * share).toFixed(2)));
}
