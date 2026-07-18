"use client";

import { useState } from "react";
import { Calculator } from "lucide-react";

export default function SchemeCalculator() {
  const [monthlyAmount, setMonthlyAmount] = useState(3000);
  const [tenure] = useState(11);

  const totalPaid = monthlyAmount * tenure;
  const bonusMonth = monthlyAmount;
  const totalValue = totalPaid + bonusMonth;
  const savings = bonusMonth;

  return (
    <div className="bg-white rounded-xl border border-warm-gray-200 p-4 sm:p-6 lg:p-8">
      <div className="flex items-center gap-2 mb-5 sm:mb-6">
        <Calculator size={18} className="text-gold-700" />
        <h3 className="font-display text-base sm:text-lg font-semibold text-warm-gray-800">
          Calculate Your Savings
        </h3>
      </div>

      {/* Input */}
      <div className="mb-6 sm:mb-8">
        <label htmlFor="monthly-amount" className="block text-sm font-medium text-warm-gray-700 mb-2">
          Monthly savings amount (₹)
        </label>
        <input
          id="monthly-amount"
          type="range"
          min={1000}
          max={20000}
          step={500}
          value={monthlyAmount}
          onChange={(e) => setMonthlyAmount(Number(e.target.value))}
          className="w-full h-2 bg-gold-100 rounded-full appearance-none cursor-pointer accent-gold-600"
        />
        <div className="flex justify-between mt-2">
          <span className="text-xs text-warm-gray-400">₹1,000</span>
          <span className="text-base sm:text-lg font-bold text-gold-700">
            ₹{monthlyAmount.toLocaleString("en-IN")}/month
          </span>
          <span className="text-xs text-warm-gray-400">₹20,000</span>
        </div>
      </div>

      {/* Results */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4">
        <div className="bg-warm-gray-50 rounded-lg p-2.5 sm:p-4 text-center">
          <p className="text-[10px] sm:text-xs text-warm-gray-500 uppercase tracking-wider mb-1">You Pay</p>
          <p className="text-sm sm:text-lg font-bold text-warm-gray-800">
            ₹{totalPaid.toLocaleString("en-IN")}
          </p>
          <p className="text-[9px] sm:text-[10px] text-warm-gray-400">{tenure} months</p>
        </div>
        <div className="bg-green-50 rounded-lg p-2.5 sm:p-4 text-center">
          <p className="text-[10px] sm:text-xs text-green-600 uppercase tracking-wider mb-1">Bonus (Free)</p>
          <p className="text-sm sm:text-lg font-bold text-green-700">
            ₹{bonusMonth.toLocaleString("en-IN")}
          </p>
          <p className="text-[9px] sm:text-[10px] text-green-500">12th month free!</p>
        </div>
        <div className="bg-gold-50 rounded-lg p-2.5 sm:p-4 text-center">
          <p className="text-[10px] sm:text-xs text-gold-700 uppercase tracking-wider mb-1">Total Value</p>
          <p className="text-sm sm:text-lg font-bold text-gold-800">
            ₹{totalValue.toLocaleString("en-IN")}
          </p>
          <p className="text-[9px] sm:text-[10px] text-gold-600">Worth of jewellery</p>
        </div>
        <div className="bg-maroon-50 rounded-lg p-2.5 sm:p-4 text-center">
          <p className="text-[10px] sm:text-xs text-maroon-600 uppercase tracking-wider mb-1">You Save</p>
          <p className="text-sm sm:text-lg font-bold text-maroon-700">
            ₹{savings.toLocaleString("en-IN")}
          </p>
          <p className="text-[9px] sm:text-[10px] text-maroon-500">~{Math.round((savings / totalPaid) * 100)}% bonus</p>
        </div>
      </div>

      <p className="text-xs text-warm-gray-400 text-center mt-4">
        * Actual gold quantity depends on gold rate at the time of purchase. The value above is the cash equivalent you receive.
      </p>
    </div>
  );
}
