import { useState, useEffect } from 'react';
import { TrendingUp, Save, RotateCcw, ArrowRight } from 'lucide-react';
import { useCurrency } from '../contexts/CurrencyContext';
import { calculateSimpleInterest, calculateCompoundInterest } from '../utils/calculations';
import { supabase } from '../lib/supabase';
import { getSessionToken } from '../lib/session';
import { GrowthChart } from './GrowthChart';

export function ComparisonTool() {
  const { currency, formatAmount } = useCurrency();
  const [principal, setPrincipal] = useState('10000');
  const [rate, setRate] = useState('5');
  const [time, setTime] = useState('5');
  const [frequency, setFrequency] = useState('annually');
  const [simpleResult, setSimpleResult] = useState<any>(null);
  const [compoundResult, setCompoundResult] = useState<any>(null);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const p = parseFloat(principal) || 0;
    const r = parseFloat(rate) || 0;
    const t = parseFloat(time) || 0;

    if (p > 0 && r > 0 && t > 0) {
      setSimpleResult(calculateSimpleInterest(p, r, t));
      setCompoundResult(calculateCompoundInterest(p, r, t, frequency));
    } else {
      setSimpleResult(null);
      setCompoundResult(null);
    }
  }, [principal, rate, time, frequency]);

  const handleReset = () => {
    setPrincipal('10000');
    setRate('5');
    setTime('5');
    setFrequency('annually');
    setSaved(false);
  };

  const handleSave = async () => {
    if (!simpleResult || !compoundResult) return;

    try {
      const sessionToken = getSessionToken();
      await supabase.from('calculations').insert({
        calculation_type: 'comparison',
        principal: parseFloat(principal),
        rate: parseFloat(rate),
        time: parseFloat(time),
        frequency,
        currency,
        session_token: sessionToken,
        result: { simple: simpleResult, compound: compoundResult },
      });
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch (error) {
      console.error('Error saving calculation:', error);
    }
  };

  const difference = compoundResult && simpleResult
    ? compoundResult.totalAmount - simpleResult.totalAmount
    : 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="bg-white dark:bg-gray-900 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-800 transition-colors mb-8">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
          Compare Simple vs Compound Interest
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Principal Amount
            </label>
            <input
              type="number"
              value={principal}
              onChange={(e) => setPrincipal(e.target.value)}
              className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
              placeholder="Enter amount"
              min="0"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Interest Rate (%)
            </label>
            <input
              type="number"
              value={rate}
              onChange={(e) => setRate(e.target.value)}
              className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
              placeholder="Enter rate"
              min="0"
              step="0.1"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Time (Years)
            </label>
            <input
              type="number"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
              placeholder="Enter time"
              min="0"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Compounding
            </label>
            <select
              value={frequency}
              onChange={(e) => setFrequency(e.target.value)}
              className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
            >
              <option value="annually">Annually</option>
              <option value="semi-annually">Semi-annually</option>
              <option value="quarterly">Quarterly</option>
              <option value="monthly">Monthly</option>
              <option value="daily">Daily</option>
            </select>
          </div>
        </div>

        <div className="flex gap-3">
          <button
            onClick={handleReset}
            className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 py-3 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors font-medium"
          >
            <RotateCcw className="w-4 h-4" />
            Reset
          </button>
          {simpleResult && compoundResult && (
            <button
              onClick={handleSave}
              className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              <Save className="w-4 h-4" />
              {saved ? 'Saved!' : 'Save Comparison'}
            </button>
          )}
        </div>
      </div>

      {simpleResult && compoundResult && (
        <>
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg p-6 text-white">
              <div className="flex items-center gap-2 mb-3">
                <TrendingUp className="w-5 h-5" />
                <h3 className="text-lg font-semibold">Simple Interest</h3>
              </div>
              <div className="space-y-3">
                <div>
                  <p className="text-blue-100 text-sm">Total Amount</p>
                  <p className="text-2xl font-bold">{formatAmount(simpleResult.totalAmount)}</p>
                </div>
                <div className="border-t border-blue-400 pt-3">
                  <p className="text-blue-100 text-sm">Interest Earned</p>
                  <p className="text-xl font-semibold">{formatAmount(simpleResult.interest)}</p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-lg p-6 text-white">
              <div className="flex items-center gap-2 mb-3">
                <TrendingUp className="w-5 h-5" />
                <h3 className="text-lg font-semibold">Compound Interest</h3>
              </div>
              <div className="space-y-3">
                <div>
                  <p className="text-green-100 text-sm">Total Amount</p>
                  <p className="text-2xl font-bold">{formatAmount(compoundResult.totalAmount)}</p>
                </div>
                <div className="border-t border-green-400 pt-3">
                  <p className="text-green-100 text-sm">Interest Earned</p>
                  <p className="text-xl font-semibold">{formatAmount(compoundResult.interest)}</p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl shadow-lg p-6 text-white">
              <div className="flex items-center gap-2 mb-3">
                <ArrowRight className="w-5 h-5" />
                <h3 className="text-lg font-semibold">Advantage</h3>
              </div>
              <div className="space-y-3">
                <div>
                  <p className="text-orange-100 text-sm">Extra Earnings</p>
                  <p className="text-2xl font-bold">{formatAmount(difference)}</p>
                </div>
                <div className="border-t border-orange-400 pt-3">
                  <p className="text-orange-100 text-sm">Percentage Gain</p>
                  <p className="text-xl font-semibold">
                    {((difference / simpleResult.totalAmount) * 100).toFixed(2)}%
                  </p>
                </div>
              </div>
            </div>
          </div>

          <GrowthChart
            simpleData={simpleResult.yearlyBreakdown}
            compoundData={compoundResult.yearlyBreakdown}
          />

          <div className="grid md:grid-cols-2 gap-6 mt-8">
            <div className="bg-white dark:bg-gray-900 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-800 transition-colors">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Simple Interest Breakdown
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-gray-700">
                      <th className="text-left py-2 px-3 text-sm font-medium text-gray-700 dark:text-gray-300">Year</th>
                      <th className="text-right py-2 px-3 text-sm font-medium text-gray-700 dark:text-gray-300">Interest</th>
                      <th className="text-right py-2 px-3 text-sm font-medium text-gray-700 dark:text-gray-300">Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {simpleResult.yearlyBreakdown.map((item: any) => (
                      <tr key={item.year} className="border-b border-gray-100 dark:border-gray-800">
                        <td className="py-2 px-3 text-sm text-gray-900 dark:text-white">{item.year}</td>
                        <td className="py-2 px-3 text-sm text-right text-gray-900 dark:text-white">{formatAmount(item.interest)}</td>
                        <td className="py-2 px-3 text-sm text-right font-semibold text-gray-900 dark:text-white">{formatAmount(item.total)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="bg-white dark:bg-gray-900 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-800 transition-colors">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Compound Interest Breakdown
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-gray-700">
                      <th className="text-left py-2 px-3 text-sm font-medium text-gray-700 dark:text-gray-300">Year</th>
                      <th className="text-right py-2 px-3 text-sm font-medium text-gray-700 dark:text-gray-300">Interest</th>
                      <th className="text-right py-2 px-3 text-sm font-medium text-gray-700 dark:text-gray-300">Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {compoundResult.yearlyBreakdown.map((item: any) => (
                      <tr key={item.year} className="border-b border-gray-100 dark:border-gray-800">
                        <td className="py-2 px-3 text-sm text-gray-900 dark:text-white">{item.year}</td>
                        <td className="py-2 px-3 text-sm text-right text-gray-900 dark:text-white">{formatAmount(item.interest)}</td>
                        <td className="py-2 px-3 text-sm text-right font-semibold text-gray-900 dark:text-white">{formatAmount(item.amount)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
