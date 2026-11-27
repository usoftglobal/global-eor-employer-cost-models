export interface StatutoryContributionRule {
  name: string;
  ratePct: number;
  appliesToBonus: boolean;
  thresholdLocal?: number;
  annualCapLocal?: number;
}

export function computeEmployerBurdenLocal(
  baseSalaryLocal: number,
  mandatoryBonusPct: number,
  rules: StatutoryContributionRule[]
): { totalCashGrossLocal: number; employerTaxesLocal: number; directCostLocal: number } {
  const mandatoryBonusLocal = baseSalaryLocal * (Math.max(0, mandatoryBonusPct) / 100);
  const totalCashGrossLocal = baseSalaryLocal + mandatoryBonusLocal;
  let employerTaxesLocal = 0;

  for (const r of rules) {
    const eligible = r.appliesToBonus ? totalCashGrossLocal : baseSalaryLocal;
    const floor = r.thresholdLocal ?? 0;
    const ceiling = r.annualCapLocal ?? Infinity;
    const band = Math.max(0, Math.min(eligible, ceiling) - floor);
    employerTaxesLocal += band * (r.ratePct / 100);
  }

  return {
    totalCashGrossLocal,
    employerTaxesLocal,
    directCostLocal: totalCashGrossLocal + employerTaxesLocal,
  };
}
