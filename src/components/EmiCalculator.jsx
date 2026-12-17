import { useState, useMemo } from "react";
import {
  validateInputs,
  calculateEmi,
  formatINR,
} from "../utils/emiCalculator";

const INITIAL_VALUES = {
  amount: "1000000",
  rate: "9.5",
  tenure: "5",
  tenureType: "years",
};

export default function EmiCalculator() {
  const [values, setValues] = useState(INITIAL_VALUES);

  const errors = useMemo(() => validateInputs(values), [values]);
  const hasErrors = Object.keys(errors).length > 0;

  const result = useMemo(() => {
    if (hasErrors) return null;
    return calculateEmi(values);
  }, [values, hasErrors]);

  const handleChange = (field) => (e) => {
    setValues((prev) => ({
      ...prev,
      [field]: e.target.value,
    }));
  };

  const handleTenureTypeChange = (nextType) => {
    if (nextType === values.tenureType) return;

    const currentTenure = Number(values.tenure);
    let converted = values.tenure;

    if (!Number.isNaN(currentTenure) && currentTenure > 0) {
      converted =
        nextType === "months"
          ? String(Math.round(currentTenure * 12))
          : String(Math.max(1, Math.round((currentTenure / 12) * 10) / 10));
    }

    setValues((prev) => ({
      ...prev,
      tenureType: nextType,
      tenure: converted,
    }));
  };

  const handleReset = () => {
    setValues(INITIAL_VALUES);
  };

  return (
    <div className="w-full max-w-4xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      {/* Header */}
      <div className="mb-8 flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-6">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
            Loan EMI calculator
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Estimate your monthly installment and total interest payable.
          </p>
        </div>
        <button
          type="button"
          onClick={handleReset}
          className="cursor-pointer rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-600 transition hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900"
        >
          Reset defaults
        </button>
      </div>

      {/* Main two-column grid */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left: Inputs */}
        <div className="space-y-6 lg:col-span-7">
          {/* Loan amount */}
          <div>
            <div className="mb-2 flex items-center justify-between">
              <label
                htmlFor="loan-amount"
                className="text-sm font-medium text-slate-700"
              >
                Loan amount
              </label>
              <span className="text-xs text-slate-400">₹1,000 – ₹100 Cr</span>
            </div>
            <div className="relative">
              <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-sm font-medium text-slate-400">
                ₹
              </span>
              <input
                id="loan-amount"
                type="number"
                inputMode="decimal"
                value={values.amount}
                onChange={handleChange("amount")}
                placeholder="e.g. 500000"
                className={`w-full rounded-xl border bg-slate-50/50 py-2.5 pl-8 pr-4 text-base font-medium text-slate-900 outline-none transition focus:bg-white focus:ring-2 ${
                  errors.amount
                    ? "border-red-300 focus:border-red-500 focus:ring-red-100"
                    : "border-slate-200 focus:border-indigo-600 focus:ring-indigo-100"
                }`}
              />
            </div>
            {errors.amount && (
              <p className="mt-1.5 text-xs font-medium text-red-600">
                {errors.amount}
              </p>
            )}
          </div>

          {/* Interest rate */}
          <div>
            <div className="mb-2 flex items-center justify-between">
              <label
                htmlFor="interest-rate"
                className="text-sm font-medium text-slate-700"
              >
                Annual interest rate
              </label>
              <span className="text-xs text-slate-400">0% – 100%</span>
            </div>
            <div className="relative">
              <input
                id="interest-rate"
                type="number"
                step="0.1"
                inputMode="decimal"
                value={values.rate}
                onChange={handleChange("rate")}
                placeholder="e.g. 9.5"
                className={`w-full rounded-xl border bg-slate-50/50 py-2.5 pl-4 pr-10 text-base font-medium text-slate-900 outline-none transition focus:bg-white focus:ring-2 ${
                  errors.rate
                    ? "border-red-300 focus:border-red-500 focus:ring-red-100"
                    : "border-slate-200 focus:border-indigo-600 focus:ring-indigo-100"
                }`}
              />
              <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3.5 text-sm font-medium text-slate-400">
                %
              </span>
            </div>
            {errors.rate && (
              <p className="mt-1.5 text-xs font-medium text-red-600">
                {errors.rate}
              </p>
            )}
          </div>

          {/* Tenure */}
          <div>
            <div className="mb-2 flex items-center justify-between">
              <label
                htmlFor="loan-tenure"
                className="text-sm font-medium text-slate-700"
              >
                Loan tenure
              </label>
              <div className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-0.5">
                <button
                  type="button"
                  onClick={() => handleTenureTypeChange("years")}
                  className={`cursor-pointer rounded-md px-3 py-1 text-xs font-medium transition ${
                    values.tenureType === "years"
                      ? "bg-white text-slate-900 shadow-xs"
                      : "text-slate-500 hover:text-slate-700"
                  }`}
                >
                  Years
                </button>
                <button
                  type="button"
                  onClick={() => handleTenureTypeChange("months")}
                  className={`cursor-pointer rounded-md px-3 py-1 text-xs font-medium transition ${
                    values.tenureType === "months"
                      ? "bg-white text-slate-900 shadow-xs"
                      : "text-slate-500 hover:text-slate-700"
                  }`}
                >
                  Months
                </button>
              </div>
            </div>
            <div className="relative">
              <input
                id="loan-tenure"
                type="number"
                step={values.tenureType === "years" ? "0.5" : "1"}
                inputMode="decimal"
                value={values.tenure}
                onChange={handleChange("tenure")}
                placeholder={
                  values.tenureType === "years" ? "e.g. 5" : "e.g. 60"
                }
                className={`w-full rounded-xl border bg-slate-50/50 py-2.5 pl-4 pr-20 text-base font-medium text-slate-900 outline-none transition focus:bg-white focus:ring-2 ${
                  errors.tenure
                    ? "border-red-300 focus:border-red-500 focus:ring-red-100"
                    : "border-slate-200 focus:border-indigo-600 focus:ring-indigo-100"
                }`}
              />
              <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3.5 text-sm text-slate-400">
                {values.tenureType === "years" ? "years" : "months"}
              </span>
            </div>
            {errors.tenure && (
              <p className="mt-1.5 text-xs font-medium text-red-600">
                {errors.tenure}
              </p>
            )}
          </div>
        </div>

        {/* Right: Results */}
        <div className="flex flex-col justify-between rounded-xl border border-slate-200/80 bg-slate-50 p-6 lg:col-span-5">
          {result ? (
            <>
              <div>
                <p className="text-sm font-medium text-slate-500">
                  Monthly EMI
                </p>
                <p className="mt-1 text-3xl font-bold tracking-tight text-slate-900 tabular-nums sm:text-4xl">
                  {formatINR(result.monthlyEmi)}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  for {result.totalMonths}{" "}
                  {result.totalMonths === 1 ? "month" : "months"}
                </p>

                {/* Breakdown list */}
                <div className="mt-6 space-y-3 border-t border-slate-200 pt-5 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-slate-600">
                      <span className="h-2.5 w-2.5 rounded-full bg-indigo-600" />
                      Principal amount
                    </span>
                    <span className="font-medium text-slate-900 tabular-nums">
                      {formatINR(Number(values.amount))}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-slate-600">
                      <span className="h-2.5 w-2.5 rounded-full bg-amber-500" />
                      Total interest
                    </span>
                    <span className="font-medium text-slate-900 tabular-nums">
                      {formatINR(result.totalInterest)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between border-t border-slate-200 pt-3">
                    <span className="font-medium text-slate-700">
                      Total payable
                    </span>
                    <span className="font-semibold text-slate-900 tabular-nums">
                      {formatINR(result.totalPayable)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Visual ratio bar */}
              <div className="mt-6">
                <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-slate-200">
                  <div
                    className="h-full bg-indigo-600 transition-all duration-300"
                    style={{ width: `${result.principalPercent}%` }}
                  />
                  <div
                    className="h-full bg-amber-500 transition-all duration-300"
                    style={{ width: `${result.interestPercent}%` }}
                  />
                </div>
                <div className="mt-2 flex justify-between text-xs text-slate-500 tabular-nums">
                  <span>Principal {result.principalPercent.toFixed(1)}%</span>
                  <span>Interest {result.interestPercent.toFixed(1)}%</span>
                </div>
              </div>
            </>
          ) : (
            <div className="flex h-full min-h-[200px] flex-col items-center justify-center text-center">
              <p className="text-sm font-medium text-slate-700">
                Enter valid loan details
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Fix the highlighted fields to see your monthly EMI and total
                interest.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
