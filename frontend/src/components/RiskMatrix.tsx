import React from 'react';
import type { Risk } from '../types/risk';
import {
  calculateRiskScore,
  getRiskLevel,
  getRiskColor,
  getRiskTextColor,
  LIKELIHOOD_SCALE,
  IMPACT_SCALE,
  SIMPLE_3X3_LIKELIHOOD,
  SIMPLE_3X3_IMPACT
} from '../utils/riskCalculations';

interface RiskMatrixProps {
  currentLikelihood?: number;
  currentImpact?: number;
  risks?: Risk[];
  is3x3Mode?: boolean;
}

const RiskMatrix: React.FC<RiskMatrixProps> = ({
  currentLikelihood,
  currentImpact,
  risks = [],
  is3x3Mode = false
}) => {
  const likelihoodScale = is3x3Mode ? SIMPLE_3X3_LIKELIHOOD : LIKELIHOOD_SCALE;
  const impactScale = is3x3Mode ? SIMPLE_3X3_IMPACT : IMPACT_SCALE;

  const getCellContent = (likelihood: number, impact: number) => {
    const score = calculateRiskScore(likelihood, impact);
    const level = getRiskLevel(score);
    const isCurrentSelection = currentLikelihood === likelihood && currentImpact === impact;
    const risksInCell = risks.filter(r => r.likelihood === likelihood && r.impact === impact);

    return {
      score,
      level,
      isCurrentSelection,
      risksInCell,
      colorClass: getRiskColor(level),
      textColorClass: getRiskTextColor(level)
    };
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h3 className="text-xl font-bold text-gray-900 mb-4">
        Risk Matrix {is3x3Mode ? '(3×3)' : '(5×5)'}
      </h3>

      <div className="overflow-x-auto">
        <div className="inline-block min-w-full">
          <div className="grid grid-cols-6 gap-1 text-sm">
            {/* Header cell */}
            <div className="bg-gray-200 p-3 font-semibold text-center border">
              <div>Impact →</div>
              <div>↓ Likelihood</div>
            </div>

            {/* Impact headers */}
            {impactScale.slice().reverse().map((impact) => (
              <div key={impact.value} className="bg-gray-200 p-3 font-semibold text-center border">
                <div>{impact.value}</div>
                <div className="text-xs">{impact.label}</div>
              </div>
            ))}

            {/* Matrix rows */}
            {likelihoodScale.slice().reverse().map((likelihood) => (
              <React.Fragment key={likelihood.value}>
                {/* Likelihood header */}
                <div className="bg-gray-200 p-3 font-semibold text-center border">
                  <div>{likelihood.value}</div>
                  <div className="text-xs">{likelihood.label}</div>
                </div>

                {/* Matrix cells */}
                {impactScale.map((impact) => {
                  const cell = getCellContent(likelihood.value, impact.value);

                  return (
                    <div
                      key={`${likelihood.value}-${impact.value}`}
                      className={`
                        p-3 border text-center min-h-[80px] flex flex-col justify-center
                        ${cell.colorClass} ${cell.textColorClass}
                        ${cell.isCurrentSelection ? 'ring-4 ring-blue-500 ring-opacity-75' : ''}
                        transition-all duration-200
                      `}
                    >
                      <div className="font-bold text-lg">{cell.score}</div>
                      <div className="text-xs font-medium">
                        {cell.level.replace('_', ' ')}
                      </div>
                      {cell.risksInCell.length > 0 && (
                        <div className="text-xs mt-1">
                          {cell.risksInCell.length} risk{cell.risksInCell.length !== 1 ? 's' : ''}
                        </div>
                      )}
                      {cell.isCurrentSelection && (
                        <div className="text-xs mt-1 font-bold">CURRENT</div>
                      )}
                    </div>
                  );
                })}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="mt-6">
        <h4 className="font-semibold text-gray-900 mb-3">Risk Levels</h4>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
          {['VERY_LOW', 'LOW', 'MEDIUM', 'HIGH', 'CRITICAL'].map((level) => {
            const colorClass = getRiskColor(level as any);
            const textColorClass = getRiskTextColor(level as any);

            return (
              <div
                key={level}
                className={`px-3 py-2 rounded-md text-center text-sm font-medium ${colorClass} ${textColorClass}`}
              >
                {level.replace('_', ' ')}
              </div>
            );
          })}
        </div>
      </div>

      {/* Instructions */}
      <div className="mt-4 text-sm text-gray-600">
        <p>
          <strong>How to read:</strong> Find the intersection of likelihood (rows) and impact (columns).
          Higher scores indicate greater risk priority.
          {currentLikelihood && currentImpact && (
            <span className="ml-2 text-blue-600 font-medium">
              Current selection is highlighted with a blue ring.
            </span>
          )}
        </p>
      </div>
    </div>
  );
};

export default RiskMatrix;