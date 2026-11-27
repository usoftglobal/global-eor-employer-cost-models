# 2026–2027 Global Employer of Record (EOR) & Statutory Cost Models

Deterministic TypeScript models for calculating total employer burden across global hiring markets: statutory social security wage caps, mandatory 13th/14th month salaries, FX conversion spreads, refundable deposit lockups, and EOR vs. local subsidiary break-even.

- Interactive TCO calculator: [EORMath](https://eormath.com)
- Country-by-country employer burden: [42-Country Statutory Tax Directory](https://eormath.com/countries)
- Platform fee & FX spread matrix: [EOR Provider Pricing Compare](https://eormath.com/providers)
- Entity decision math: [EOR vs. Local Subsidiary Break-Even](https://eormath.com/eor-vs-entity)
- Mandatory bonus rules: [13th & 14th Month Salary Guide](https://eormath.com/13th-month-salary)

## Core Formula

```ts
TotalCashGross = BaseSalary * (1 + MandatoryBonusPct / 100)
TaxableBand(c) = max(0, min(EligibleSalary, c.annualCapLocal ?? Infinity) - (c.thresholdLocal ?? 0))
EmployerTaxes  = sum(TaxableBand(c) * c.ratePct / 100)
AllInAnnualTCO = TotalCashGross + EmployerTaxes + AnnualEorFee + (AnnualPayroll * FxSpreadPct / 100)
```

## Disclaimer

Indicative educational payroll formulas based on 2026–2027 public social security schedules and OECD Taxing Wages. Not legal, tax, or certified payroll advice.
