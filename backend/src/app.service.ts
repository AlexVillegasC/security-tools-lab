import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getInfo(): object {
    return {
      name: 'UNA Security Risk Calculator',
      version: '1.0.0',
      description: 'A comprehensive risk assessment tool for security management. This tool helps teams quickly estimate and compare risks using standardized likelihood and impact scales.',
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
