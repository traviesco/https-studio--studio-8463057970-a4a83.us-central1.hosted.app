import { BookOpen, HelpCircle, Lightbulb, Calculator } from 'lucide-react';

export function LearnSection() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center gap-3 mb-8">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-2 rounded-lg">
          <BookOpen className="w-6 h-6 text-white" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Learn About Interest
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Understanding simple and compound interest
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <div className="bg-white dark:bg-gray-900 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-800 transition-colors">
          <div className="flex items-center gap-2 mb-4">
            <Calculator className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
              What is Simple Interest?
            </h3>
          </div>
          <div className="space-y-4 text-gray-700 dark:text-gray-300">
            <p>
              Simple interest is calculated only on the principal amount of a loan or deposit. It doesn't take into account any interest that has been earned previously.
            </p>
            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 border border-blue-200 dark:border-blue-800">
              <p className="font-semibold text-blue-900 dark:text-blue-300 mb-2">Formula:</p>
              <p className="font-mono text-sm">SI = (P × R × T) / 100</p>
              <p className="text-sm mt-2 text-blue-800 dark:text-blue-400">
                Where P = Principal, R = Rate, T = Time
              </p>
            </div>
            <div>
              <p className="font-semibold mb-2">Example:</p>
              <p className="text-sm">
                If you deposit $10,000 at 5% simple interest for 3 years:
              </p>
              <ul className="list-disc list-inside text-sm mt-2 space-y-1 ml-4">
                <li>Interest = (10,000 × 5 × 3) / 100 = $1,500</li>
                <li>Total Amount = $10,000 + $1,500 = $11,500</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-900 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-800 transition-colors">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-5 h-5 text-green-600 dark:text-green-400" />
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
              What is Compound Interest?
            </h3>
          </div>
          <div className="space-y-4 text-gray-700 dark:text-gray-300">
            <p>
              Compound interest is calculated on both the principal amount and the accumulated interest from previous periods. This creates a compounding effect where your money grows faster over time.
            </p>
            <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4 border border-green-200 dark:border-green-800">
              <p className="font-semibold text-green-900 dark:text-green-300 mb-2">Formula:</p>
              <p className="font-mono text-sm">A = P(1 + r/n)^(nt)</p>
              <p className="text-sm mt-2 text-green-800 dark:text-green-400">
                Where P = Principal, r = Rate, n = Frequency, t = Time
              </p>
            </div>
            <div>
              <p className="font-semibold mb-2">Example:</p>
              <p className="text-sm">
                If you invest $10,000 at 5% compounded annually for 3 years:
              </p>
              <ul className="list-disc list-inside text-sm mt-2 space-y-1 ml-4">
                <li>Year 1: $10,500</li>
                <li>Year 2: $11,025</li>
                <li>Year 3: $11,576.25</li>
                <li>Total Interest = $1,576.25</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl shadow-lg p-6 text-white">
        <div className="flex items-center gap-2 mb-4">
          <Lightbulb className="w-6 h-6" />
          <h3 className="text-xl font-semibold">Key Differences</h3>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          <div>
            <h4 className="font-semibold mb-2">Calculation Method</h4>
            <p className="text-sm text-orange-100">
              Simple interest is calculated only on principal. Compound interest is calculated on principal plus accumulated interest.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-2">Growth Rate</h4>
            <p className="text-sm text-orange-100">
              Simple interest grows linearly. Compound interest grows exponentially over time.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-2">Total Returns</h4>
            <p className="text-sm text-orange-100">
              Compound interest always yields higher returns than simple interest over the same period.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-8 bg-white dark:bg-gray-900 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-800 transition-colors">
        <div className="flex items-center gap-2 mb-6">
          <HelpCircle className="w-5 h-5 text-blue-600 dark:text-blue-400" />
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
            Frequently Asked Questions
          </h3>
        </div>
        <div className="space-y-6">
          <div>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
              Which is better: Simple or Compound Interest?
            </h4>
            <p className="text-gray-700 dark:text-gray-300 text-sm">
              For investors and savers, compound interest is better as it generates higher returns. For borrowers, simple interest is preferable as it results in lower total interest payments.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
              How does compounding frequency affect returns?
            </h4>
            <p className="text-gray-700 dark:text-gray-300 text-sm">
              More frequent compounding (daily, monthly) generates higher returns than less frequent compounding (annually, semi-annually). The difference becomes more significant with larger amounts and longer time periods.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
              Where is simple interest commonly used?
            </h4>
            <p className="text-gray-700 dark:text-gray-300 text-sm">
              Simple interest is commonly used in short-term loans, car loans, and some types of personal loans. It's easier to calculate and understand.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
              Where is compound interest commonly used?
            </h4>
            <p className="text-gray-700 dark:text-gray-300 text-sm">
              Compound interest is used in savings accounts, investment accounts, retirement funds, credit cards, and most long-term financial products.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
              What is the power of compound interest?
            </h4>
            <p className="text-gray-700 dark:text-gray-300 text-sm">
              Albert Einstein reportedly called compound interest the "eighth wonder of the world." Over long periods, compound interest can significantly multiply your wealth, especially when combined with regular contributions and reinvested earnings.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-8 bg-blue-50 dark:bg-blue-900/20 rounded-xl p-6 border border-blue-200 dark:border-blue-800">
        <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-300 mb-4">
          Financial Tips
        </h3>
        <ul className="space-y-3 text-sm text-blue-800 dark:text-blue-400">
          <li className="flex items-start gap-2">
            <span className="text-blue-600 dark:text-blue-400 mt-0.5">•</span>
            <span>Start investing early to maximize the benefits of compound interest</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-blue-600 dark:text-blue-400 mt-0.5">•</span>
            <span>Choose accounts with more frequent compounding for better returns</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-blue-600 dark:text-blue-400 mt-0.5">•</span>
            <span>Reinvest your earnings to take full advantage of compound growth</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-blue-600 dark:text-blue-400 mt-0.5">•</span>
            <span>Even small differences in interest rates can have big impacts over time</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-blue-600 dark:text-blue-400 mt-0.5">•</span>
            <span>Use these calculators to compare different investment or loan options</span>
          </li>
        </ul>
      </div>
    </div>
  );
}

function TrendingUp({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      <path d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path>
    </svg>
  );
}
