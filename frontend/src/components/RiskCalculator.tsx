import React, { useState, useEffect } from 'react';
import type { Risk } from '../types/risk';
import { RiskStatus } from '../types/risk';
import {
  calculateRiskScore,
  getRiskLevel,
  getRiskColor,
  getRiskTextColor,
  LIKELIHOOD_SCALE,
  IMPACT_SCALE
} from '../utils/riskCalculations';
import { saveRisksToStorage, loadRisksFromStorage } from '../utils/localStorage';

interface RiskCalculatorProps {
  onRiskCalculated?: (risk: Risk) => void;
  is3x3Mode?: boolean;
}

const RiskCalculator: React.FC<RiskCalculatorProps> = ({
  onRiskCalculated,
  is3x3Mode = false
}) => {
  const [hazard, setHazard] = useState('');
  const [description, setDescription] = useState('');
  const [likelihood, setLikelihood] = useState(1);
  const [impact, setImpact] = useState(1);
  const [risks, setRisks] = useState<Risk[]>([]);

  useEffect(() => {
    const loadedRisks = loadRisksFromStorage();
    setRisks(loadedRisks);
  }, []);

  useEffect(() => {
    saveRisksToStorage(risks);
  }, [risks]);

  const score = calculateRiskScore(likelihood, impact);
  const riskLevel = getRiskLevel(score);
  const colorClass = getRiskColor(riskLevel);
  const textColorClass = getRiskTextColor(riskLevel);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!hazard.trim()) return;

    const newRisk: Risk = {
      id: Date.now().toString(),
      hazard: hazard.trim(),
      description: description.trim() || undefined,
      likelihood,
      impact,
      score,
      riskLevel,
      status: RiskStatus.OPEN,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    const updatedRisks = [...risks, newRisk].sort((a, b) => b.score - a.score);
    setRisks(updatedRisks);

    if (onRiskCalculated) {
      onRiskCalculated(newRisk);
    }

    setHazard('');
    setDescription('');
    setLikelihood(1);
    setImpact(1);
  };

  const deleteRisk = (id: string) => {
    const updatedRisks = risks.filter(risk => risk.id !== id);
    setRisks(updatedRisks);
  };

  const likelihoodOptions = is3x3Mode
    ? LIKELIHOOD_SCALE.slice(0, 3).map((item, index) => ({ ...item, value: index + 1, label: ['Low', 'Medium', 'High'][index] }))
    : LIKELIHOOD_SCALE;
  const impactOptions = is3x3Mode
    ? IMPACT_SCALE.slice(0, 3).map((item, index) => ({ ...item, value: index + 1, label: ['Slight', 'Moderate', 'Extreme'][index] }))
    : IMPACT_SCALE;

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">
          Risk Calculator {is3x3Mode ? '(3×3 Matrix)' : '(5×5 Matrix)'}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="hazard" className="block text-sm font-medium text-gray-700 mb-2">
              Hazard Description *
            </label>
            <input
              type="text"
              id="hazard"
              value={hazard}
              onChange={(e) => setHazard(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Enter the hazard or risk scenario..."
              required
            />
          </div>

          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
              Additional Details (Optional)
            </label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Add any additional context or details..."
            />
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Likelihood: {likelihoodOptions.find(l => l.value === likelihood)?.label}
              </label>
              <select
                value={likelihood}
                onChange={(e) => setLikelihood(Number(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {likelihoodOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.value} - {option.label}
                  </option>
                ))}
              </select>
              <p className="text-xs text-gray-500 mt-1">
                {likelihoodOptions.find(l => l.value === likelihood)?.description}
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Impact: {impactOptions.find(i => i.value === impact)?.label}
              </label>
              <select
                value={impact}
                onChange={(e) => setImpact(Number(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {impactOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.value} - {option.label}
                  </option>
                ))}
              </select>
              <p className="text-xs text-gray-500 mt-1">
                {impactOptions.find(i => i.value === impact)?.description}
              </p>
            </div>
          </div>

          <div className="bg-gray-50 p-4 rounded-md">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">Risk Score:</span>
              <span className="text-lg font-bold">{score}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-700">Risk Level:</span>
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${colorClass} ${textColorClass}`}>
                {riskLevel.replace('_', ' ')}
              </span>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
          >
            Add to Risk List
          </button>
        </form>
      </div>

      {/* Risk List */}
      {risks.length > 0 && (
        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-bold text-gray-900">Risk List</h3>
            <span className="text-sm text-gray-500">
              {risks.length} risk{risks.length !== 1 ? 's' : ''} (sorted by severity)
            </span>
          </div>

          <div className="space-y-3">
            {risks.map((risk) => (
              <div
                key={risk.id}
                className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900 mb-1">{risk.hazard}</h4>
                    {risk.description && (
                      <p className="text-sm text-gray-600 mb-2">{risk.description}</p>
                    )}
                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                      <span>Likelihood: {risk.likelihood}</span>
                      <span>Impact: {risk.impact}</span>
                      <span>Score: {risk.score}</span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getRiskColor(risk.riskLevel)} ${getRiskTextColor(risk.riskLevel)}`}>
                      {risk.riskLevel.replace('_', ' ')}
                    </span>
                    <button
                      onClick={() => deleteRisk(risk.id)}
                      className="text-red-600 hover:text-red-800 text-sm"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default RiskCalculator;