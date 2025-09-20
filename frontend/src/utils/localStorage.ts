import type { Risk } from '../types/risk';

const STORAGE_KEY = 'risk-calculator-risks';

export function saveRisksToStorage(risks: Risk[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(risks));
  } catch (error) {
    console.error('Failed to save risks to localStorage:', error);
  }
}

export function loadRisksFromStorage(): Risk[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (error) {
    console.error('Failed to load risks from localStorage:', error);
  }
  return [];
}

export function clearRisksStorage(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Failed to clear risks from localStorage:', error);
  }
}