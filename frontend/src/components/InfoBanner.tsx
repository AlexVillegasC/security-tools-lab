import React, { useState, useEffect } from 'react';
import { apiService, type ApiInfo } from '../services/api';

const InfoBanner: React.FC = () => {
  const [apiInfo, setApiInfo] = useState<ApiInfo | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    const fetchApiInfo = async () => {
      try {
        const info = await apiService.getInfo();
        setApiInfo(info);
      } catch (error) {
        console.error('Error fetching API info:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchApiInfo();
  }, []);

  if (isLoading) {
    return (
      <div className="bg-blue-50 border-l-4 border-blue-400 p-4 mb-6">
        <div className="flex">
          <div className="flex-shrink-0">
            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-400"></div>
          </div>
          <div className="ml-3">
            <p className="text-sm text-blue-700">Loading system information...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!apiInfo) {
    return (
      <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-6">
        <div className="flex">
          <div className="flex-shrink-0">
            <svg className="h-5 w-5 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
          </div>
          <div className="ml-3">
            <p className="text-sm text-yellow-700">
              Unable to connect to backend API. Running in offline mode.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-green-50 border-l-4 border-green-400 p-4 mb-6">
      <div className="flex items-start justify-between">
        <div className="flex">
          <div className="flex-shrink-0">
            <svg className="h-5 w-5 text-green-400" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
          </div>
          <div className="ml-3 flex-1">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-medium text-green-800">
                {apiInfo.name} v{apiInfo.version}
              </h3>
              <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="text-green-600 hover:text-green-800 text-xs font-medium"
              >
                {isExpanded ? 'Show less' : 'Show details'}
              </button>
            </div>
            <p className="text-sm text-green-700 mt-1">
              {apiInfo.description}
            </p>

            {isExpanded && (
              <div className="mt-3 space-y-2">
                <div>
                  <h4 className="text-xs font-semibold text-green-800 uppercase tracking-wide">
                    Features
                  </h4>
                  <ul className="mt-1 text-xs text-green-700 space-y-1">
                    {apiInfo.features.map((feature, index) => (
                      <li key={index} className="flex items-start">
                        <span className="mr-2">•</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex items-center justify-between text-xs text-green-600">
                  <span>By {apiInfo.author}</span>
                  <span>© {apiInfo.year}</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default InfoBanner;