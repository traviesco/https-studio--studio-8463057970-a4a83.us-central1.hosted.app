import { useState, useEffect } from 'react';
import { Clock, Trash2, TrendingUp, RefreshCw } from 'lucide-react';
import { supabase, Calculation } from '../lib/supabase';
import { useCurrency, currencies } from '../contexts/CurrencyContext';
import { getSessionToken } from '../lib/session';

export function History() {
  const { formatAmount } = useCurrency();
  const [calculations, setCalculations] = useState<Calculation[]>([]);
  const [loading, setLoading] = useState(true);

  const loadCalculations = async () => {
    setLoading(true);
    try {
      const sessionToken = getSessionToken();
      const { data, error } = await supabase
        .from('calculations')
        .select('*')
        .eq('session_token', sessionToken)
        .order('created_at', { ascending: false })
        .limit(50);

      if (error) throw error;
      setCalculations(data || []);
    } catch (error) {
      console.error('Error loading calculations:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCalculations();
  }, []);

  const handleDelete = async (id: string) => {
    try {
      const sessionToken = getSessionToken();
      const { error } = await supabase
        .from('calculations')
        .delete()
        .eq('id', id)
        .eq('session_token', sessionToken);

      if (error) throw error;
      setCalculations(calculations.filter(c => c.id !== id));
    } catch (error) {
      console.error('Error deleting calculation:', error);
    }
  };

  const formatCurrency = (amount: number, currency: string) => {
    const symbol = currencies[currency as keyof typeof currencies]?.symbol || '$';
    return `${symbol}${amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-2 rounded-lg">
            <Clock className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              Calculation History
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {calculations.length} saved calculations
            </p>
          </div>
        </div>
        <button
          onClick={loadCalculations}
          className="flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
        >
          <RefreshCw className="w-4 h-4" />
          Refresh
        </button>
      </div>

      {calculations.length === 0 ? (
        <div className="bg-white dark:bg-gray-900 rounded-xl shadow-lg p-12 border border-gray-200 dark:border-gray-800 transition-colors text-center">
          <TrendingUp className="w-16 h-16 text-gray-300 dark:text-gray-700 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
            No saved calculations yet
          </h3>
          <p className="text-gray-500 dark:text-gray-400">
            Start calculating and save your results to see them here.
          </p>
        </div>
      ) : (
        <div className="grid gap-4">
          {calculations.map((calc) => (
            <div
              key={calc.id}
              className="bg-white dark:bg-gray-900 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-800 transition-colors hover:border-blue-300 dark:hover:border-blue-700"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-3">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      calc.calculation_type === 'simple'
                        ? 'bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300'
                        : calc.calculation_type === 'compound'
                        ? 'bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300'
                        : 'bg-orange-100 dark:bg-orange-900 text-orange-700 dark:text-orange-300'
                    }`}>
                      {calc.calculation_type.charAt(0).toUpperCase() + calc.calculation_type.slice(1)}
                    </span>
                    <span className="text-sm text-gray-500 dark:text-gray-400">
                      {new Date(calc.created_at).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </span>
                  </div>

                  <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Principal</p>
                      <p className="text-lg font-semibold text-gray-900 dark:text-white">
                        {formatCurrency(calc.principal, calc.currency)}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Rate</p>
                      <p className="text-lg font-semibold text-gray-900 dark:text-white">
                        {calc.rate}%
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Time</p>
                      <p className="text-lg font-semibold text-gray-900 dark:text-white">
                        {calc.time} years
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                        {calc.calculation_type === 'comparison' ? 'Compound Advantage' : 'Total Amount'}
                      </p>
                      <p className="text-lg font-bold text-blue-600 dark:text-blue-400">
                        {calc.calculation_type === 'comparison'
                          ? formatCurrency(
                              calc.result.compound.totalAmount - calc.result.simple.totalAmount,
                              calc.currency
                            )
                          : formatCurrency(calc.result.totalAmount, calc.currency)}
                      </p>
                    </div>
                  </div>

                  {calc.frequency && (
                    <div className="mt-3 text-sm text-gray-600 dark:text-gray-400">
                      Compounding: <span className="font-medium capitalize">{calc.frequency}</span>
                    </div>
                  )}
                </div>

                <button
                  onClick={() => handleDelete(calc.id)}
                  className="p-2 text-gray-400 hover:text-red-600 dark:hover:text-red-400 transition-colors rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20"
                  aria-label="Delete calculation"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
