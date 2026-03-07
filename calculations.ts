export interface SimpleInterestResult {
  interest: number;
  totalAmount: number;
  principal: number;
  rate: number;
  time: number;
  yearlyBreakdown: Array<{
    year: number;
    interest: number;
    total: number;
  }>;
}

export interface CompoundInterestResult {
  interest: number;
  totalAmount: number;
  principal: number;
  rate: number;
  time: number;
  frequency: string;
  yearlyBreakdown: Array<{
    year: number;
    amount: number;
    interest: number;
  }>;
}

export function calculateSimpleInterest(
  principal: number,
  rate: number,
  time: number
): SimpleInterestResult {
  const interest = (principal * rate * time) / 100;
  const totalAmount = principal + interest;

  const yearlyBreakdown = [];
  for (let year = 1; year <= time; year++) {
    const yearInterest = (principal * rate * year) / 100;
    yearlyBreakdown.push({
      year,
      interest: yearInterest,
      total: principal + yearInterest,
    });
  }

  return {
    interest,
    totalAmount,
    principal,
    rate,
    time,
    yearlyBreakdown,
  };
}

export function calculateCompoundInterest(
  principal: number,
  rate: number,
  time: number,
  frequency: string
): CompoundInterestResult {
  const frequencies: Record<string, number> = {
    annually: 1,
    'semi-annually': 2,
    quarterly: 4,
    monthly: 12,
    daily: 365,
  };

  const n = frequencies[frequency] || 1;
  const r = rate / 100;
  const totalAmount = principal * Math.pow(1 + r / n, n * time);
  const interest = totalAmount - principal;

  const yearlyBreakdown = [];
  for (let year = 1; year <= time; year++) {
    const amount = principal * Math.pow(1 + r / n, n * year);
    const yearInterest = amount - principal;
    yearlyBreakdown.push({
      year,
      amount,
      interest: yearInterest,
    });
  }

  return {
    interest,
    totalAmount,
    principal,
    rate,
    time,
    frequency,
    yearlyBreakdown,
  };
}
