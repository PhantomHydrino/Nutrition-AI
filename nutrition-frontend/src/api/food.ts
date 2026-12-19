import api from './index';
import type { FoodLog } from '../types/types';

export const analyzeFood = async (food: string): Promise<FoodLog> => {
  const res = await api.post('/food/analyze', { food });
  return res.data;
};

export const getHistory = async (): Promise<FoodLog[]> => {
  const res = await api.get('/food/history');
  const data = res.data;
  return Array.isArray(data) ? data : [];
};