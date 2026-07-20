import api from './index';
import type { DailyAnalytics, WeeklyAnalytics } from '../types/types';

export const getDaily = async (): Promise<DailyAnalytics> => {
  const res = await api.get('/analytics/daily');
  return res.data;
};

export const getWeekly = async (): Promise<WeeklyAnalytics> => {
  const res = await api.get('/analytics/weekly');
  return res.data;
};