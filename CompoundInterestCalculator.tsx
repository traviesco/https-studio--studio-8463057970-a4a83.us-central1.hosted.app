import { useState, useEffect } from 'react';
import { TrendingUp, Save, RotateCcw } from 'lucide-react';
import { useCurrency } from '../contexts/CurrencyContext';
import { calculateCompoundInterest, CompoundInterestResult } from '../utils/calculations';
import { supabase } from '../lib/supabase';
import { getSessionToken } from '../lib/session';

export function CompoundInterestCalculator() {
  const { currency, formatAmount } = useCurrency();
  const [principal, setPrincipal] = useState('10000');
  const [rate, setRate] = useState('5');
  const [time, setTime] = useState('3');
  const [frequency, setFrequency] = useState('annually');
  const [result, setResult] = useState<CompoundInterestResult | null>(null);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const p = parseFloat(principal) || 0;
    const r = parseFloat(rate) || 0;
    const t = parseFloat(time) || 0;

    if (p > 0 && r > 0 && t > 0) {
      setResult(calculateCompoundInterest(p, r, t, frequency));
    } else {
      setResult(null);
    }
  }, [principal, rate, time, frequency]);

  const handleReset = () => {
    setPrincipal('10000');
    setRate('5');
    setTime('3');
    setFrequency('annually');
    setResult(null);
    setSaved(false);
  };

  const handleSave = async () => {
    if (!result) return;

    try {
      const sessionToken = getSessionToken();
      await supabase.from('calculations').insert({
        calculation_type: 'compound',
        principal: result.principal,
        rate: result.rate,
        time: result.time,
        frequency: result.frequency,
        currency,
        session_token: sessionToken,
        result: result,
      });
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch (error) {
      console.error('Error saving calculation:', error);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid lg:grid-cols-2 gap-8">
        <div className="bg-white dark:bg-gray-900 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-800 transition-colors">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            Compound Interest Calculator
          </h2>

          <div className="space-y-6">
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
                Annual Interest Rate (%)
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
                Time Period (Years)
              </label>
              <input
                type="number"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                placeholder="Enter time in years"
                min="0"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Compounding Frequency
              </label>
              <select
                value={frequency}
                onChange={(e) => setFrequency(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
              >
                <option value="annually">Annually (1x per year)</option>
                <option value="semi-annually">Semi-annually (2x per year)</option>
                <option value="quarterly">Quarterly (4x per year)</option>
                <option value="monthly">Monthly (12x per year)</option>
                <option value="daily">Daily (365x per year)</option>
              </select>
            </div>

            <div className="flex gap-3 pt-4">
              <button
                onClick={handleReset}
                className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors font-medium"
              >
                <RotateCcw className="w-4 h-4" />
                Reset
              </button>
              {result && (
                <button
                  onClick={handleSave}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
                >
                  <Save className="w-4 h-4" />
                  {saved ? 'Saved!' : 'Save'}
                </button>
              )}
            </div>
          </div>
        </div>

        {result && (
          <div className="space-y-6">
            <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-lg p-6 text-white">
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp className="w-5 h-5" />
                <h3 className="text-lg font-semibold">Results</h3>
              </div>

              <div className="space-y-4">
                <div>
                  <p className="text-green-100 text-sm mb-1">Total Amount</p>
                  <p className="text-3xl font-bold">{formatAmount(result.totalAmount)}</p>
                </div>
                <div className="border-t border-green-400 pt-4">
                  <p className="text-green-100 text-sm mb-1">Compound Interest Earned</p>
                  <p className="text-2xl font-semibold">{formatAmount(result.interest)}</p>
                </div>
                <div className="border-t border-green-400 pt-4">
                  <p className="text-green-100 text-sm mb-1">Compounding</p>
                  <p className="text-lg font-medium capitalize">{result.frequency}</p>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-gray-900 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-800 transition-colors">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                How It's Calculated
              </h3>
              <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 font-mono text-sm text-gray-700 dark:text-gray-300 space-y-2">
                <p>A = P(1 + r/n)^(nt)</p>
                <p>CI = A - P</p>
                <div className="text-xs mt-2 space-y-1 opacity-80">
                  <p>Where:</p>
                  <p>P = Principal ({formatAmount(result.principal)})</p>
                  <p>r = Rate ({result.rate}%)</p>
                  <p>n = Frequency (times per year)</p>
                  <p>t = Time ({result.time} years)</p>
                </div>
                <div className="border-t border-gray-200 dark:border-gray-700 pt-2 mt-2">
                  <p className="font-bold">Total Amount = {formatAmount(result.totalAmount)}</p>
                  <p className="font-bold">Interest = {formatAmount(result.interest)}</p>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-gray-900 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-800 transition-colors">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Year-by-Year Growth
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-gray-700">
                      <th className="text-left py-2 px-3 text-sm font-medium text-gray-700 dark:text-gray-300">Year</th>
                      <th className="text-right py-2 px-3 text-sm font-medium text-gray-700 dark:text-gray-300">Total Interest</th>
                      <th className="text-right py-2 px-3 text-sm font-medium text-gray-700 dark:text-gray-300">Total Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {result.yearlyBreakdown.map((item) => (
                      <tr key={item.year} className="border-b border-gray-100 dark:border-gray-800">
                        <td className="py-2 px-3 text-sm text-gray-900 dark:text-white">Year {item.year}</td>
                        <td className="py-2 px-3 text-sm text-right text-gray-900 dark:text-white">{formatAmount(item.interest)}</td>
                        <td className="py-2 px-3 text-sm text-right font-semibold text-gray-900 dark:text-white">{formatAmount(item.amount)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
