const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3005';

export interface ApiInfo {
  name: string;
  version: string;
  description: string;
  features: string[];
  author: string;
  year: number;
}

export const apiService = {
  async getInfo(): Promise<ApiInfo> {
    try {
      const response = await fetch(`${API_BASE_URL}/`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error('Failed to fetch API info:', error);
      // Return fallback info if API is not available
      return {
        name: 'UNA Security Risk Calculator',
        version: '1.0.0',
        description: 'A comprehensive risk assessment tool for security management (offline mode)',
        features: [
          'Interactive risk calculation (Likelihood × Impact)',
          '5×5 and 3×3 risk matrices with color-coded severity levels',
          'Risk prioritization and management',
          'Real-time risk scoring and classification',
          'Local storage for offline functionality'
        ],
        author: 'UNA InfoSec Team',
        year: new Date().getFullYear()
      };
    }
  }
};