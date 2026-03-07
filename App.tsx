import { useState } from 'react';
import { ThemeProvider } from './contexts/ThemeContext';
import { CurrencyProvider } from './contexts/CurrencyContext';
import { Header } from './components/Header';
import { Navigation } from './components/Navigation';
import { SimpleInterestCalculator } from './components/SimpleInterestCalculator';
import { CompoundInterestCalculator } from './components/CompoundInterestCalculator';
import { ComparisonTool } from './components/ComparisonTool';
import { History } from './components/History';
import { LearnSection } from './components/LearnSection';

function App() {
  const [activeTab, setActiveTab] = useState('simple');

  return (
    <ThemeProvider>
      <CurrencyProvider>
        <div className="min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors">
          <Header />
          <Navigation activeTab={activeTab} onTabChange={setActiveTab} />

          <main>
            {activeTab === 'simple' && <SimpleInterestCalculator />}
            {activeTab === 'compound' && <CompoundInterestCalculator />}
            {activeTab === 'comparison' && <ComparisonTool />}
            {activeTab === 'history' && <History />}
            {activeTab === 'learn' && <LearnSection />}
          </main>

          <footer className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 mt-12 transition-colors">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
              <p className="text-center text-sm text-gray-500 dark:text-gray-400">
                Interest Calculator - Calculate simple and compound interest with ease
              </p>
            </div>
          </footer>
        </div>
      </CurrencyProvider>
    </ThemeProvider>
  );
}

export default App;
