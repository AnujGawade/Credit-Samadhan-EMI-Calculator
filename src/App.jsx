import { RefreshCw } from "lucide-react";
import { useMemo, useState } from "react";
import { calculateEMI } from "./utils/calculateEMI";
import { formatCurrency } from "./utils/common";

const DEFAULT_VALUES = {
  amount: "25000",
  rate: "8.5",
  tenure: "3",
  tenureType: "years",
};

const App = () => {
  const [values, setValues] = useState(DEFAULT_VALUES);

  const amount = Number(values.amount);
  const rate = Number(values.rate);
  const tenure = Number(values.tenure);

  const months = values.tenureType === "years" ? tenure * 12 : tenure;

  const updateValue = (field, value) => {
    setValues((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleTenureType = (type) => {
    if (type === values.tenureType) return;

    const convertedTenure =
      type === "months"
        ? Number(values.tenure) * 12
        : Number(values.tenure) / 12;

    setValues((prev) => ({
      ...prev,
      tenureType: type,
      tenure: String(
        Number.isFinite(convertedTenure)
          ? Math.round(convertedTenure * 100) / 100
          : 3,
      ),
    }));
  };

  const handleReset = () => {
    setValues(DEFAULT_VALUES);
  };

  const isValid =
    values.amount.trim() !== "" &&
    values.rate.trim() !== "" &&
    values.tenure.trim() !== "" &&
    Number.isFinite(amount) &&
    Number.isFinite(rate) &&
    Number.isFinite(tenure) &&
    amount >= 500 &&
    amount <= 1000000 &&
    rate >= 0.1 &&
    rate <= 36 &&
    Number.isInteger(tenure) &&
    tenure >= 1 &&
    tenure <= (values.tenureType === "years" ? 30 : 360);

  const results = useMemo(() => {
    if (!isValid) return null;

    return calculateEMI(amount, rate, months);
  }, [isValid, amount, rate, months]);

  const principalPercentage = results
    ? (amount / results.totalPayment) * 100
    : 0;

  const interestPercentage = results
    ? (results.totalInterest / results.totalPayment) * 100
    : 0;

  const inputClass =
    "w-full rounded-2xl border border-[#c9c9d8] bg-white px-4 py-3 text-[18px] font-semibold text-[#20212a] outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100";

  return (
    <main className="min-h-screen bg-[#f9f8fe] px-4 py-4 sm:flex sm:items-center sm:justify-center sm:py-6">
      <div className="mx-auto w-full max-w-[980px] rounded-[28px] border border-[#ceccdc] bg-white p-5 shadow-[0_1px_2px_rgba(25,28,60,0.03)] sm:p-7">
        {/* Header */}
        <header className="mb-7 flex items-center justify-between gap-3 sm:gap-5">
          <div className="flex min-w-0 items-center gap-3 sm:gap-5">
            <img
              src="/credit-samadhaan-logo.avif"
              alt="Credit Samadhaan — We Fix Credit Score"
              className="h-auto w-[112px] shrink-0 object-contain sm:w-[190px]"
            />
            <div className="h-12 shrink-0 border-l border-[#d7d6df] sm:h-[76px]" />
            <div className="min-w-0">
              <h1 className="text-[22px] font-bold tracking-[-0.04em] text-[#202127] sm:text-[32px]">
                Loan EMI Calculator
              </h1>

              <p className="mt-1 text-[12px] leading-5 text-[#555766] sm:text-[16px] sm:leading-6">
                Estimate your monthly installment and total interest payable.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleReset}
            title="Reset calculator"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#c9c8dc] bg-[#f5f4fc] text-[#414252] transition hover:bg-blue-50 sm:h-[46px] sm:w-[46px]"
          >
            <RefreshCw />
          </button>
        </header>

        <div className="grid gap-5 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div className="lg:order-2 lg:self-center">
            {/* EMI Card */}
            <section className="relative isolate mb-4 overflow-hidden rounded-[27px] bg-gradient-to-br from-[#0848c8] via-[#073db5] to-[#063aa8] p-6 text-white sm:p-7">
              <img
                src="/card_watermark_logo.png"
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute -left-12 top-10 -z-10 h-[230px] w-[230px] object-contain opacity-[0.12] mix-blend-screen"
              />

              {/* Card header */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <svg width="43" height="34" viewBox="0 0 43 34" fill="none">
                    <rect
                      x="1"
                      y="1"
                      width="41"
                      height="32"
                      rx="5"
                      stroke="#dce8ff"
                      strokeWidth="1.5"
                      fill="#ffffff"
                      fillOpacity=".16"
                    />
                    <path
                      d="M1 12H42M1 23H42M14 1V33M29 1V33"
                      stroke="#dce8ff"
                      strokeWidth="1"
                    />
                  </svg>

                  <svg
                    width="23"
                    height="23"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                  >
                    <circle
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="white"
                      strokeWidth="2"
                    />
                    <path
                      d="M10 8.5a5 5 0 0 1 0 7M13 10a2.5 2.5 0 0 1 0 4"
                      stroke="white"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>

                <div className="flex items-center gap-2 sm:gap-3">
                  <img
                    src="/credit_samadhan-logo-white.png"
                    alt="Credit Samadhaan"
                    className="h-8 w-[76px] object-contain sm:w-[104px]"
                  />
                  <span className="rounded-full border border-white/30 px-2.5 py-1.5 font-mono text-[10px] tracking-wider sm:px-3 sm:text-xs">
                    EMI CARD
                  </span>
                </div>
              </div>

              {/* Monthly EMI */}
              <div className="mt-6">
                <p className="text-[13px] font-medium uppercase tracking-wide text-blue-100">
                  Monthly EMI
                </p>

                <h2 className="mt-1 text-[40px] font-bold tracking-[-0.04em] sm:text-[48px]">
                  {results ? formatCurrency(results.emi) : "--"}
                </h2>
              </div>

              {/* Card summary */}
              <div className="mt-6 grid grid-cols-[1fr_1fr_auto] gap-2 border-t border-white/25 pt-4">
                <div>
                  <p className="text-[13px] text-blue-100">Total interest</p>
                  <p className="mt-1.5 font-mono text-[13px] font-medium sm:text-base">
                    {results ? formatCurrency(results.totalInterest) : "--"}
                  </p>
                </div>

                <div>
                  <p className="text-[13px] text-blue-100">Total payable</p>
                  <p className="mt-1.5 font-mono text-[13px] font-medium sm:text-base">
                    {results ? formatCurrency(results.totalPayment) : "--"}
                  </p>
                </div>

                <div className="text-right">
                  <p className="text-[13px] text-blue-100">Term</p>
                  <p className="mt-1.5 font-mono text-[13px] font-medium sm:text-base">
                    {results ? `${months} MO` : "--"}
                  </p>
                </div>
              </div>
            </section>

            {/* Principal and Interest Breakdown */}
            <section className="mb-2 px-1">
              <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-slate-200">
                <div
                  className="bg-[#063caf] transition-all duration-300"
                  style={{ width: `${principalPercentage}%` }}
                />

                <div
                  className="bg-[#08766d] transition-all duration-300"
                  style={{ width: `${interestPercentage}%` }}
                />
              </div>

              <div className="mt-2 flex items-center justify-between text-xs text-[#56565e] sm:text-sm">
                <span className="flex items-center gap-1.5">
                  <span className="h-3 w-3 rounded-full bg-[#063caf]" />
                  Principal {results ? Math.round(principalPercentage) : 0}%
                </span>

                <span className="flex items-center gap-1.5">
                  <span className="h-3 w-3 rounded-full bg-[#08766d]" />
                  Interest {results ? Math.round(interestPercentage) : 0}%
                </span>
              </div>
            </section>
          </div>

          <div className="space-y-4 lg:order-1 lg:pt-1">
            {/* Loan Amount */}
            <section className="mb-4">
              <div className="mb-2 flex items-center justify-between gap-2">
                <label className="text-[15px] font-semibold text-[#25252a]">
                  Loan amount
                </label>

                <span className="text-xs text-[#686870] sm:text-sm">
                  ₹500 – ₹10,00,000
                </span>
              </div>

              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#444]">
                  ₹
                </span>

                <input
                  type="number"
                  value={values.amount}
                  onChange={(e) => updateValue("amount", e.target.value)}
                  className={`${inputClass} pl-9`}
                  placeholder="Enter loan amount"
                  min="500"
                  max="1000000"
                />
              </div>

              <input
                type="range"
                min="500"
                max="1000000"
                step="500"
                value={
                  Number.isFinite(amount)
                    ? Math.min(1000000, Math.max(500, amount))
                    : 500
                }
                onChange={(e) => updateValue("amount", e.target.value)}
                className="mt-2 h-2 w-full cursor-pointer accent-[#0640b8]"
              />

              <p className="mt-1 text-xs text-[#686870]">
                Principal borrowed in INR
              </p>
            </section>

            {/* Interest Rate */}
            <section className="mb-4">
              <div className="mb-2 flex items-center justify-between gap-2">
                <label className="text-[15px] font-semibold text-[#25252a]">
                  Interest rate (% p.a.)
                </label>

                <span className="text-xs text-[#686870] sm:text-sm">
                  0.1% – 36%
                </span>
              </div>

              <div className="relative">
                <input
                  type="number"
                  value={values.rate}
                  onChange={(e) => updateValue("rate", e.target.value)}
                  className={`${inputClass} pr-12`}
                  placeholder="Enter interest rate"
                  min="0.1"
                  max="36"
                  step="0.1"
                />

                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[#444]">
                  %
                </span>
              </div>

              <input
                type="range"
                min="0.1"
                max="36"
                step="0.1"
                value={
                  Number.isFinite(rate)
                    ? Math.min(36, Math.max(0.1, rate))
                    : 0.1
                }
                onChange={(e) => updateValue("rate", e.target.value)}
                className="mt-2 h-2 w-full cursor-pointer accent-[#0640b8]"
              />

              <p className="mt-1 text-xs text-[#686870]">
                Annual fixed interest rate
              </p>
            </section>

            {/* Loan Tenure */}
            <section>
              <div className="mb-2 flex flex-wrap items-center justify-between gap-3">
                <label className="text-[15px] font-semibold text-[#25252a]">
                  Loan tenure
                </label>

                <div className="flex rounded-full border border-[#d5d3df] bg-[#f0eff8] p-1">
                  <button
                    type="button"
                    onClick={() => handleTenureType("years")}
                    className={`rounded-full px-5 py-2 text-xs font-semibold transition ${
                      values.tenureType === "years"
                        ? "bg-[#0640b8] text-white shadow-sm"
                        : "text-[#555562] hover:bg-white"
                    }`}
                  >
                    Years
                  </button>

                  <button
                    type="button"
                    onClick={() => handleTenureType("months")}
                    className={`rounded-full px-5 py-2 text-xs font-semibold transition ${
                      values.tenureType === "months"
                        ? "bg-[#0640b8] text-white shadow-sm"
                        : "text-[#555562] hover:bg-white"
                    }`}
                  >
                    Months
                  </button>
                </div>
              </div>

              <div className="relative">
                <input
                  type="number"
                  value={values.tenure}
                  onChange={(e) => updateValue("tenure", e.target.value)}
                  className={`${inputClass} pr-14`}
                  placeholder="Enter tenure"
                  min="1"
                  max={values.tenureType === "years" ? "30" : "360"}
                  step="1"
                />

                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-[#444]">
                  {values.tenureType === "years" ? "yr" : "mo"}
                </span>
              </div>

              <input
                type="range"
                min="1"
                max={values.tenureType === "years" ? "30" : "360"}
                step="1"
                value={
                  Number.isFinite(tenure)
                    ? Math.min(
                        values.tenureType === "years" ? 30 : 360,
                        Math.max(1, tenure),
                      )
                    : 1
                }
                onChange={(e) => updateValue("tenure", e.target.value)}
                className="mt-2 h-2 w-full cursor-pointer accent-[#0640b8]"
              />

              <p className="mt-1 text-xs text-[#686870]">
                {values.tenureType === "years"
                  ? `1 to 30 years (${months} months)`
                  : `1 to 360 months (${months} months)`}
              </p>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
};

export default App;
