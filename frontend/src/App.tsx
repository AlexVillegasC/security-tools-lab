import { useState } from 'react';
import RiskCalculator from './components/RiskCalculator';
import RiskMatrix from './components/RiskMatrix';
import InfoBanner from './components/InfoBanner';
import type { Risk } from './types/risk';
import { loadRisksFromStorage } from './utils/localStorage';

type TabType = '5x5' | '3x3';

function App() {
  const [activeTab, setActiveTab] = useState<TabType>('5x5');
  const [currentLikelihood, setCurrentLikelihood] = useState<number>(1);
  const [currentImpact, setCurrentImpact] = useState<number>(1);
  const [risks, setRisks] = useState<Risk[]>(() => loadRisksFromStorage());

  const handleRiskCalculated = (risk: Risk) => {
    setCurrentLikelihood(risk.likelihood);
    setCurrentImpact(risk.impact);
    const updatedRisks = [...risks, risk].sort((a, b) => b.score - a.score);
    setRisks(updatedRisks);
  };

  const is3x3Mode = activeTab === '3x3';

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-6">
            <h1 className="text-3xl font-bold text-gray-900">
              UNA Security Risk Calculator
            </h1>
            <p className="mt-2 text-sm text-gray-600">
              Assess and prioritize security risks using standardized likelihood and impact scales
            </p>
          </div>
        </div>
      </header>

      {/* Tab Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            <button
              onClick={() => setActiveTab('5x5')}
              className={`${
                activeTab === '5x5'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              } whitespace-nowrap py-2 px-1 border-b-2 font-medium text-sm transition-colors`}
            >
              5×5 Matrix (Detailed)
            </button>
            <button
              onClick={() => setActiveTab('3x3')}
              className={`${
                activeTab === '3x3'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              } whitespace-nowrap py-2 px-1 border-b-2 font-medium text-sm transition-colors`}
            >
              3×3 Matrix (Simplified)
            </button>
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* API Information Banner */}
        <InfoBanner />

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Column - Calculator */}
          <div>
            <RiskCalculator
              onRiskCalculated={handleRiskCalculated}
              is3x3Mode={is3x3Mode}
            />
          </div>

          {/* Right Column - Matrix */}
          <div>
            <RiskMatrix
              currentLikelihood={currentLikelihood}
              currentImpact={currentImpact}
              risks={risks}
              is3x3Mode={is3x3Mode}
            />

            {/* Quick Stats */}
            {risks.length > 0 && (
              <div className="mt-6 bg-white rounded-lg shadow-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Stats</h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-600">Total Risks:</span>
                    <span className="ml-2 font-semibold">{risks.length}</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Average Score:</span>
                    <span className="ml-2 font-semibold">
                      {(risks.reduce((sum, r) => sum + r.score, 0) / risks.length).toFixed(1)}
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-600">Highest Score:</span>
                    <span className="ml-2 font-semibold">
                      {Math.max(...risks.map(r => r.score))}
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-600">Critical/High:</span>
                    <span className="ml-2 font-semibold">
                      {risks.filter(r => r.riskLevel === 'CRITICAL' || r.riskLevel === 'HIGH').length}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-sm text-gray-500">
            UNA InfoSec Team © {new Date().getFullYear()} |
            Formula: Risk Score = Likelihood × Impact |
            <span className="ml-2 text-blue-600">Data stored locally in your browser</span>
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
