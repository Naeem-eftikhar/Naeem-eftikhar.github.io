import React, { useState, useEffect } from 'react';
import { Calculator, DollarSign, TrendingUp, Percent, ArrowRight } from 'lucide-react';

export default function ProfitCalculator() {
  const [platform, setPlatform] = useState<'amazon' | 'ebay'>('amazon');
  const [sellingPrice, setSellingPrice] = useState<number>(39.99);
  const [cogs, setCogs] = useState<number>(12.50);
  const [shipping, setShipping] = useState<number>(5.00);
  const [referralFeePercent, setReferralFeePercent] = useState<number>(15);
  const [fbaFee, setFbaFee] = useState<number>(5.50); // FBA fee for Amazon, or transaction/insertion for eBay
  const [adSpendPerUnit, setAdSpendPerUnit] = useState<number>(4.00);

  // Calculated states
  const [revenue, setRevenue] = useState<number>(0);
  const [referralFeeVal, setReferralFeeVal] = useState<number>(0);
  const [totalFees, setTotalFees] = useState<number>(0);
  const [netProfit, setNetProfit] = useState<number>(0);
  const [margin, setMargin] = useState<number>(0);
  const [roi, setRoi] = useState<number>(0);

  useEffect(() => {
    // Reset defaults based on platform
    if (platform === 'ebay') {
      setReferralFeePercent(13.25); // standard ebay store fee
      setFbaFee(0.30); // ebay fixed transaction fee
    } else {
      setReferralFeePercent(15); // standard amazon referral fee
      setFbaFee(5.50); // average standard FBA fulfillment fee
    }
  }, [platform]);

  useEffect(() => {
    const rev = sellingPrice;
    const refFee = (sellingPrice * referralFeePercent) / 100;
    const totFees = refFee + fbaFee + adSpendPerUnit;
    const profit = rev - cogs - shipping - totFees;
    const marg = rev > 0 ? (profit / rev) * 100 : 0;
    const returnOnInvestment = cogs > 0 ? (profit / cogs) * 100 : 0;

    setRevenue(rev);
    setReferralFeeVal(refFee);
    setTotalFees(totFees);
    setNetProfit(profit);
    setMargin(marg);
    setRoi(returnOnInvestment);
  }, [sellingPrice, cogs, shipping, referralFeePercent, fbaFee, adSpendPerUnit]);

  return (
    <div id="profit-calculator" className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 lg:p-8 max-w-4xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 border-b border-slate-100 pb-5">
        <div>
          <h3 className="text-xl font-display font-semibold text-slate-900 flex items-center gap-2">
            <Calculator className="h-5 w-5 text-indigo-600" />
            Interactive E-commerce Profit & Margin Analyzer
          </h3>
          <p className="text-sm text-slate-500 mt-1">
            Simulate product launches and assess unit economics designed by Naeem.
          </p>
        </div>
        
        {/* Platform Switcher */}
        <div className="flex bg-slate-100 p-1 rounded-lg self-start md:self-center">
          <button
            onClick={() => setPlatform('amazon')}
            className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${
              platform === 'amazon'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Amazon FBA
          </button>
          <button
            onClick={() => setPlatform('ebay')}
            className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${
              platform === 'ebay'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            eBay Store
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        {/* Input Controls */}
        <div className="md:col-span-7 space-y-5">
          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label className="text-sm font-medium text-slate-700 flex items-center gap-1">
                <DollarSign className="h-3.5 w-3.5 text-slate-400" />
                Target Selling Price
              </label>
              <span className="text-sm font-mono font-semibold text-slate-900">${sellingPrice.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min="5"
              max="200"
              step="0.5"
              value={sellingPrice}
              onChange={(e) => setSellingPrice(parseFloat(e.target.value))}
              className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-indigo-600"
            />
            <div className="flex justify-between text-2xs text-slate-400 mt-1">
              <span>$5.00</span>
              <span>$200.00</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">
                Cost of Goods (COGS)
              </label>
              <div className="relative rounded-lg shadow-2xs">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <span className="text-slate-400 text-xs">$</span>
                </div>
                <input
                  type="number"
                  step="0.01"
                  value={cogs}
                  onChange={(e) => setCogs(Math.max(0, parseFloat(e.target.value) || 0))}
                  className="block w-full pl-7 pr-3 py-1.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">
                Product Shipping Cost
              </label>
              <div className="relative rounded-lg shadow-2xs">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <span className="text-slate-400 text-xs">$</span>
                </div>
                <input
                  type="number"
                  step="0.01"
                  value={shipping}
                  onChange={(e) => setShipping(Math.max(0, parseFloat(e.target.value) || 0))}
                  className="block w-full pl-7 pr-3 py-1.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">
                Marketplace Fee (%)
              </label>
              <div className="relative rounded-lg shadow-2xs">
                <input
                  type="number"
                  step="0.1"
                  value={referralFeePercent}
                  onChange={(e) => setReferralFeePercent(Math.max(0, parseFloat(e.target.value) || 0))}
                  className="block w-full pr-7 pl-3 py-1.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 text-right font-mono"
                />
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                  <span className="text-slate-400 text-xs">%</span>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">
                {platform === 'amazon' ? 'FBA Fulfillment Fee' : 'eBay Insertion/Fixed'}
              </label>
              <div className="relative rounded-lg shadow-2xs">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <span className="text-slate-400 text-xs">$</span>
                </div>
                <input
                  type="number"
                  step="0.01"
                  value={fbaFee}
                  onChange={(e) => setFbaFee(Math.max(0, parseFloat(e.target.value) || 0))}
                  className="block w-full pl-7 pr-3 py-1.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">
                Estimated Ad Spend / Unit
              </label>
              <div className="relative rounded-lg shadow-2xs">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <span className="text-slate-400 text-xs">$</span>
                </div>
                <input
                  type="number"
                  step="0.01"
                  value={adSpendPerUnit}
                  onChange={(e) => setAdSpendPerUnit(Math.max(0, parseFloat(e.target.value) || 0))}
                  className="block w-full pl-7 pr-3 py-1.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500"
                />
              </div>
            </div>
          </div>

          <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 text-xs text-slate-600 space-y-2">
            <h4 className="font-semibold text-slate-700 flex items-center gap-1">
              <TrendingUp className="h-3.5 w-3.5 text-indigo-500" />
              Naeem's Strategic Insight:
            </h4>
            <p>
              {platform === 'amazon' 
                ? 'On Amazon, a 15% referral fee and Standard FBA Fee can consume ~30% of sales price. Keeping a COGS ratio below 25-30% of your retail price is vital to leave headroom for PPC advertising campaigns.' 
                : 'On eBay, Store Subscriptions and Category Fees are optimized on a sliding scale. Sourcing bulk items via Alibaba allows dropshippers to minimize unit shipping rates and protect profit margins.'
              }
            </p>
          </div>
        </div>

        {/* Output Metrics */}
        <div className="md:col-span-5 bg-slate-900 rounded-2xl p-6 text-white flex flex-col justify-between">
          <div>
            <h4 className="text-xs font-mono tracking-wider uppercase text-slate-400 mb-4">
              Financial Projections
            </h4>

            <div className="space-y-4">
              <div>
                <span className="text-2xs text-slate-400 block">Selling Price</span>
                <span className="text-xl font-display font-semibold text-white">${sellingPrice.toFixed(2)}</span>
              </div>

              <div className="border-t border-slate-800 pt-3 flex justify-between text-xs text-slate-300">
                <span>Cost of Goods + Shipping</span>
                <span className="font-mono">${(cogs + shipping).toFixed(2)}</span>
              </div>

              <div className="flex justify-between text-xs text-slate-300">
                <span>Total Marketplace Fees</span>
                <span className="font-mono">${totalFees.toFixed(2)}</span>
              </div>

              <div className="border-t border-slate-800 pt-4">
                <span className="text-2xs text-indigo-400 block font-semibold uppercase tracking-wider">Estimated Net Profit</span>
                <div className="flex items-baseline gap-2">
                  <span className={`text-3xl font-display font-bold ${netProfit >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                    ${netProfit.toFixed(2)}
                  </span>
                  <span className="text-xs text-slate-400">/ unit</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-slate-800 grid grid-cols-2 gap-4">
            <div className="bg-slate-800/50 rounded-xl p-3 border border-slate-800">
              <span className="text-3xs text-slate-400 block uppercase tracking-wider font-semibold">Net Margin</span>
              <span className={`text-lg font-display font-bold block mt-1 ${margin >= 20 ? 'text-emerald-400' : margin > 0 ? 'text-amber-400' : 'text-rose-400'}`}>
                {margin.toFixed(1)}%
              </span>
            </div>
            <div className="bg-slate-800/50 rounded-xl p-3 border border-slate-800">
              <span className="text-3xs text-slate-400 block uppercase tracking-wider font-semibold">ROI (on COGS)</span>
              <span className={`text-lg font-display font-bold block mt-1 ${roi >= 100 ? 'text-emerald-400' : roi > 0 ? 'text-indigo-400' : 'text-rose-400'}`}>
                {roi.toFixed(1)}%
              </span>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-slate-800 text-3xs text-slate-500 text-center">
            Designed to reflect direct listing analysis models used by virtual assistants.
          </div>
        </div>
      </div>
    </div>
  );
}
