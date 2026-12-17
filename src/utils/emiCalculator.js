export function validateInputs({ amount, rate, tenure, tenureType }) {
  const errors = {};

  if (amount === "" || amount === null) {
    errors.amount = "Please enter a loan amount.";
  } else if (Number.isNaN(Number(amount)) || Number(amount) <= 0) {
    errors.amount = "Loan amount must be greater than zero.";
  } else if (Number(amount) > 1000000000) {
    errors.amount = "Amount cannot exceed ₹100 crore.";
  }

  if (rate === "" || rate === null) {
    errors.rate = "Please enter an annual interest rate.";
  } else if (Number.isNaN(Number(rate)) || Number(rate) < 0) {
    errors.rate = "Interest rate cannot be negative.";
  } else if (Number(rate) > 100) {
    errors.rate = "Interest rate cannot exceed 100%.";
  }

  const maxTenure = tenureType === "years" ? 50 : 600;
  if (tenure === "" || tenure === null) {
    errors.tenure = "Please enter the loan tenure.";
  } else if (Number.isNaN(Number(tenure)) || Number(tenure) <= 0) {
    errors.tenure = "Tenure must be greater than zero.";
  } else if (!Number.isInteger(Number(tenure)) && tenureType === "months") {
    errors.tenure = "Months must be a whole number.";
  } else if (Number(tenure) > maxTenure) {
    errors.tenure = `Tenure cannot exceed ${maxTenure} ${tenureType}.`;
  }

  return errors;
}

export function calculateEmi({ amount, rate, tenure, tenureType }) {
  const principal = Number(amount);
  const annualRate = Number(rate);
  const totalMonths =
    tenureType === "years" ? Math.round(Number(tenure) * 12) : Number(tenure);

  if (principal <= 0 || totalMonths <= 0 || annualRate < 0) {
    return null;
  }

  // Handle 0% interest edge case explicitly to avoid division by zero
  if (annualRate === 0) {
    const monthlyEmi = principal / totalMonths;
    return {
      monthlyEmi,
      totalInterest: 0,
      totalPayable: principal,
      principalPercent: 100,
      interestPercent: 0,
      totalMonths,
    };
  }

  const monthlyRate = annualRate / 12 / 100;
  const factor = Math.pow(1 + monthlyRate, totalMonths);
  const monthlyEmi = (principal * monthlyRate * factor) / (factor - 1);
  const totalPayable = monthlyEmi * totalMonths;
  const totalInterest = totalPayable - principal;

  const principalPercent = (principal / totalPayable) * 100;
  const interestPercent = (totalInterest / totalPayable) * 100;

  return {
    monthlyEmi,
    totalInterest,
    totalPayable,
    principalPercent,
    interestPercent,
    totalMonths,
  };
}

export function formatINR(value) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Math.round(value));
}
