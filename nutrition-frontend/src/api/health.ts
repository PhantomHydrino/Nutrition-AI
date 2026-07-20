import api from './index';
import type { HealthProfile, HealthSummary } from '../types/types';

/**
 * Create / Update health profile
 * POST /health/profile
 */
export const updateHealthProfile = async (profile: HealthProfile) => {
  const res = await api.post('/health/profile', profile);
  return res.data;
};

/**
 * Get health profile
 * GET /health/profile
 */
export const getHealthProfile = async (): Promise<HealthProfile> => {
  const res = await api.get('/health/profile');
  return res.data;
};

/**
 * Dashboard endpoint
 * GET /health/summary
 */
export const getHealthSummary = async (): Promise<HealthSummary> => {
  const res = await api.get('/health/summary');
  return res.data;
};