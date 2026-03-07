import { useMemo, useState } from 'react';
import { useCurrency } from '../contexts/CurrencyContext';

interface GrowthChartProps {
  simpleData: Array<{ year: number; total: number }>;
  compoundData: Array<{ year: number; amount: number }>;
}

export function GrowthChart({ simpleData, compoundData }: GrowthChartProps) {
  const { formatAmount } = useCurrency();
  const [hoveredYear, setHoveredYear] = useState<number | null>(null);

  const chartData = useMemo(() => {
    const maxValue = Math.max(
      ...simpleData.map(d => d.total),
      ...compoundData.map(d => d.amount)
    );
    const minValue = Math.min(
      simpleData[0]?.total || 0,
      compoundData[0]?.amount || 0
    );

    return {
      maxValue,
      minValue,
      range: maxValue - minValue,
    };
  }, [simpleData, compoundData]);

  const getYPosition = (value: number) => {
    const { maxValue, minValue, range } = chartData;
    const percentage = ((value - minValue) / range) * 100;
    return 100 - percentage;
  };

  const simplePath = simpleData.map((d, i) => {
    const x = (i / (simpleData.length - 1)) * 100;
    const y = getYPosition(d.total);
    return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
  }).join(' ');

  const compoundPath = compoundData.map((d, i) => {
    const x = (i / (compoundData.length - 1)) * 100;
    const y = getYPosition(d.amount);
    return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
  }).join(' ');

  return (
    <div className="bg-white dark:bg-gray-900 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-800 transition-colors">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
        Growth Over Time
      </h3>

      <div className="relative h-80 mb-4">
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="w-full h-full"
        >
          <defs>
            <linearGradient id="simpleGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="rgb(59, 130, 246)" stopOpacity="0.3" />
              <stop offset="100%" stopColor="rgb(59, 130, 246)" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="compoundGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="rgb(34, 197, 94)" stopOpacity="0.3" />
              <stop offset="100%" stopColor="rgb(34, 197, 94)" stopOpacity="0" />
            </linearGradient>
          </defs>

          <path
            d={`${simplePath} L 100 100 L 0 100 Z`}
            fill="url(#simpleGradient)"
            className="transition-all duration-300"
          />

          <path
            d={simplePath}
            fill="none"
            stroke="rgb(59, 130, 246)"
            strokeWidth="0.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="transition-all duration-300"
          />

          <path
            d={`${compoundPath} L 100 100 L 0 100 Z`}
            fill="url(#compoundGradient)"
            className="transition-all duration-300"
          />

          <path
            d={compoundPath}
            fill="none"
            stroke="rgb(34, 197, 94)"
            strokeWidth="0.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="transition-all duration-300"
          />

          {simpleData.map((d, i) => {
            const x = (i / (simpleData.length - 1)) * 100;
            const y = getYPosition(d.total);
            return (
              <circle
                key={`simple-${i}`}
                cx={x}
                cy={y}
                r={hoveredYear === d.year ? "1.5" : "0.8"}
                fill="rgb(59, 130, 246)"
                className="cursor-pointer transition-all duration-200"
                onMouseEnter={() => setHoveredYear(d.year)}
                onMouseLeave={() => setHoveredYear(null)}
              />
            );
          })}

          {compoundData.map((d, i) => {
            const x = (i / (compoundData.length - 1)) * 100;
            const y = getYPosition(d.amount);
            return (
              <circle
                key={`compound-${i}`}
                cx={x}
                cy={y}
                r={hoveredYear === d.year ? "1.5" : "0.8"}
                fill="rgb(34, 197, 94)"
                className="cursor-pointer transition-all duration-200"
                onMouseEnter={() => setHoveredYear(d.year)}
                onMouseLeave={() => setHoveredYear(null)}
              />
            );
          })}
        </svg>

        <div className="absolute inset-x-0 bottom-0 flex justify-between px-2 text-xs text-gray-500 dark:text-gray-400">
          {simpleData.map((d) => (
            <span key={d.year}>Yr {d.year}</span>
          ))}
        </div>

        <div className="absolute inset-y-0 left-0 flex flex-col justify-between text-xs text-gray-500 dark:text-gray-400 -ml-12">
          <span>{formatAmount(chartData.maxValue)}</span>
          <span>{formatAmount(chartData.minValue)}</span>
        </div>
      </div>

      <div className="flex items-center justify-center gap-6 mt-6">
        <div className="flex items-center gap-2">
          <div className="w-4 h-1 bg-blue-500 rounded"></div>
          <span className="text-sm text-gray-700 dark:text-gray-300">Simple Interest</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-1 bg-green-500 rounded"></div>
          <span className="text-sm text-gray-700 dark:text-gray-300">Compound Interest</span>
        </div>
      </div>

      {hoveredYear !== null && (
        <div className="mt-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
          <p className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
            Year {hoveredYear}
          </p>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-gray-500 dark:text-gray-400">Simple Interest</p>
              <p className="font-semibold text-blue-600 dark:text-blue-400">
                {formatAmount(simpleData[hoveredYear - 1]?.total || 0)}
              </p>
            </div>
            <div>
              <p className="text-gray-500 dark:text-gray-400">Compound Interest</p>
              <p className="font-semibold text-green-600 dark:text-green-400">
                {formatAmount(compoundData[hoveredYear - 1]?.amount || 0)}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
