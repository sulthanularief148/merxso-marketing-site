import rawGrid from './pricing-grid.json';

export type MarketCode = 'IN' | 'ROW';
export type BillingInterval = 'MONTHLY' | 'ANNUAL';

interface MarketSpec {
  label: string;
  currency: string;
  locale: string;
  defaultInterval: BillingInterval;
}

interface TierSpec {
  code: string;
  name: string;
  includedSeats: number;
  maxUsers: number;
  maxBranches: number;
  quoteOnly: boolean;
}

interface PriceSpec {
  monthly: string;
  annual: string;
  seatMonthly: string;
  seatAnnual: string;
}

export interface PricingGrid {
  markets: Record<MarketCode, MarketSpec>;
  tiers: TierSpec[];
  prices: Record<MarketCode, Record<string, PriceSpec>>;
}

export const pricingGrid = rawGrid as PricingGrid;

export const MARKET_CODES = Object.keys(pricingGrid.markets) as MarketCode[];

export interface PlanCard {
  code: string;
  name: string;
  quoteOnly: boolean;
  price: string | null;
  period: string | null;
  perMonthNote: string | null;
  savingsPercent: number | null;
  usersLine: string;
  extraUsersLine: string | null;
  branchesLine: string;
}

export function formatMoney(amount: number, market: MarketSpec): string {
  return new Intl.NumberFormat(market.locale, {
    style: 'currency',
    currency: market.currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function annualSavingsPercent(monthly: number, annual: number): number {
  const twelveMonths = monthly * 12;
  if (twelveMonths <= 0 || annual >= twelveMonths) return 0;
  return Math.floor(((twelveMonths - annual) * 100) / twelveMonths);
}

export function buildPlanCards(marketCode: MarketCode, interval: BillingInterval): PlanCard[] {
  const market = pricingGrid.markets[marketCode];
  const isAnnual = interval === 'ANNUAL';

  return pricingGrid.tiers.map((tier): PlanCard => {
    const spec = pricingGrid.prices[marketCode][tier.code];
    const monthly = Number(spec.monthly);
    const annual = Number(spec.annual);
    const seat = Number(isAnnual ? spec.seatAnnual : spec.seatMonthly);

    const usersLine = tier.quoteOnly
      ? `${tier.includedSeats} users included, more by agreement`
      : `${tier.includedSeats} users included, up to ${tier.maxUsers}`;

    return {
      code: tier.code,
      name: tier.name,
      quoteOnly: tier.quoteOnly,
      price: tier.quoteOnly ? null : formatMoney(isAnnual ? annual : monthly, market),
      period: tier.quoteOnly ? null : isAnnual ? '/year' : '/month',
      perMonthNote:
        !tier.quoteOnly && isAnnual ? `about ${formatMoney(Math.round(annual / 12), market)} a month` : null,
      savingsPercent: !tier.quoteOnly && isAnnual ? annualSavingsPercent(monthly, annual) : null,
      usersLine,
      extraUsersLine: tier.quoteOnly
        ? null
        : `Extra users ${formatMoney(seat, market)}${isAnnual ? '/user/year' : '/user/month'}`,
      branchesLine: tier.quoteOnly
        ? 'Branch limits by agreement'
        : `Up to ${tier.maxBranches} branches`,
    };
  });
}

export function selfServeMonthlyRange(marketCode: MarketCode): { low: number; high: number; count: number } {
  const amounts = pricingGrid.tiers
    .filter((tier) => !tier.quoteOnly)
    .map((tier) => Number(pricingGrid.prices[marketCode][tier.code].monthly));

  return { low: Math.min(...amounts), high: Math.max(...amounts), count: amounts.length };
}
