import React, { useState } from "react";
import { Calculator, DollarSign, Calendar, Percent, CheckCircle2, Download } from "lucide-react";
import { Currency } from "../types";
import { formatPrice } from "../utils/formatters";

interface MortgageCalculatorProps {
  currency: Currency;
}

export const MortgageCalculator: React.FC<MortgageCalculatorProps> = ({ currency }) => {
  const [propertyValue, setPropertyValue] = useState(32894.7368);
  const [downPaymentPercent, setDownPaymentPercent] = useState(20);
  const [interestRate, setInterestRate] = useState(7.5);
  const [tenureYears, setTenureYears] = useState(20);

  const downPaymentAmount = propertyValue * (downPaymentPercent / 100);
  const loanPrincipal = propertyValue - downPaymentAmount;
  const monthlyRate = interestRate / 100 / 12;
  const totalMonths = tenureYears * 12;

  const monthlyRepayment =
    monthlyRate > 0
      ? (loanPrincipal * (monthlyRate * Math.pow(1 + monthlyRate, totalMonths))) /
        (Math.pow(1 + monthlyRate, totalMonths) - 1)
      : loanPrincipal / totalMonths;

  const totalPayment = monthlyRepayment * totalMonths;
  const totalInterest = totalPayment - loanPrincipal;

  return (
    <div className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-xl space-y-8">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
          <Calculator className="w-6 h-6" />
        </div>
        <div>
          <h3 className="text-xl font-extrabold text-slate-900">
            Mortgage & Loan Calculator
          </h3>
          <p className="text-xs text-slate-500">
            Estimate monthly repayments, total interest, and required deposit
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Sliders Form */}
        <div className="space-y-6">
          {/* Property Value */}
          <div>
            <div className="flex justify-between text-xs font-bold text-slate-700 mb-2">
              <span>Property Acquisition Value</span>
              <span className="text-blue-600 text-sm font-black">
                {formatPrice(propertyValue, currency)}
              </span>
            </div>
            <input
              type="range"
              min={65.7895}
              max={328947.3684}
              step={657.8947}
              value={propertyValue}
              onChange={(e) => setPropertyValue(Number(e.target.value))}
              className="w-full accent-blue-600 cursor-pointer"
            />
          </div>

          {/* Down Payment */}
          <div>
            <div className="flex justify-between text-xs font-bold text-slate-700 mb-2">
              <span>Down Payment Deposit ({downPaymentPercent}%)</span>
              <span className="text-emerald-600 text-sm font-black">
                {formatPrice(downPaymentAmount, currency)}
              </span>
            </div>
            <input
              type="range"
              min="10"
              max="50"
              step="5"
              value={downPaymentPercent}
              onChange={(e) => setDownPaymentPercent(Number(e.target.value))}
              className="w-full accent-blue-600 cursor-pointer"
            />
          </div>

          {/* Interest Rate */}
          <div>
            <div className="flex justify-between text-xs font-bold text-slate-700 mb-2">
              <span>Annual Interest Rate ({interestRate}%)</span>
              <span className="text-slate-900 font-black">{interestRate}%</span>
            </div>
            <input
              type="range"
              min="3"
              max="18"
              step="0.5"
              value={interestRate}
              onChange={(e) => setInterestRate(Number(e.target.value))}
              className="w-full accent-blue-600 cursor-pointer"
            />
          </div>

          {/* Tenure */}
          <div>
            <div className="flex justify-between text-xs font-bold text-slate-700 mb-2">
              <span>Loan Tenure ({tenureYears} Years)</span>
              <span className="text-slate-900 font-black">{tenureYears} Years</span>
            </div>
            <input
              type="range"
              min="5"
              max="30"
              step="5"
              value={tenureYears}
              onChange={(e) => setTenureYears(Number(e.target.value))}
              className="w-full accent-blue-600 cursor-pointer"
            />
          </div>
        </div>

        {/* Calculation Result Summary Card */}
        <div className="bg-slate-950 text-white rounded-2xl p-6 flex flex-col justify-between space-y-6 shadow-lg border border-slate-800">
          <div className="space-y-4">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-amber-400">
              Estimated Financial Breakdown
            </span>

            <div>
              <span className="text-xs text-slate-400 block font-medium">Monthly Repayment</span>
              <div className="text-3xl sm:text-4xl font-black text-white mt-1">
                {formatPrice(monthlyRepayment, currency)} <span className="text-xs font-normal text-slate-400">/ mo</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-800 text-xs">
              <div>
                <span className="text-slate-400 block">Loan Principal:</span>
                <span className="font-bold text-white text-sm">
                  {formatPrice(loanPrincipal, currency)}
                </span>
              </div>
              <div>
                <span className="text-slate-400 block">Total Interest:</span>
                <span className="font-bold text-amber-300 text-sm">
                  {formatPrice(totalInterest, currency)}
                </span>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
            <span className="text-[11px] text-slate-400">
              Pre-approved banking partners: FirstBank, Zenith, Standard Chartered
            </span>
            <button
              onClick={() => alert("Detailed PDF Repayment Schedule generated and downloaded.")}
              className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
