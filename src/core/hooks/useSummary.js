import { useState, useEffect, useCallback } from 'react';
import { 
  getSummary, 
  getDefaultSummary, 
  getActivitySummary, 
  getTaskSummary, 
  getAllSummary,
  getDailySummary,
  getWeeklySummary,
  getMonthlySummary
} from '../services/api/summary_api_service.js';

/**
 * Custom hook for fetching summary data
 * @param {Object} options - Configuration options
 * @param {string} options.type - Type filter: 'all', 'activity', 'task'
 * @param {string} options.range - Time range: 'daily', 'weekly', 'monthly'
 * @param {string} options.sort - Sort by: 'duration', 'frequency'
 * @param {boolean} options.autoFetch - Whether to fetch data automatically on mount
 * @returns {Object} Hook state and methods
 */
export const useSummary = (options = {}) => {
  const {
    type = 'task',
    range = 'monthly',
    sort = 'frequency',
    autoFetch = true
  } = options;

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchSummary = useCallback(async (params = {}) => {
    try {
      setLoading(true);
      setError(null);
      
      const summaryParams = {
        type: params.type || type,
        range: params.range || range,
        sort: params.sort || sort
      };
      
      const result = await getSummary(summaryParams);
      setData(result);
      return result;
    } catch (err) {
      setError(err.message);
      console.error('Summary fetch error:', err);
      return null;
    } finally {
      setLoading(false);
    }
  }, [type, range, sort]);

  const refresh = useCallback(() => {
    return fetchSummary();
  }, [fetchSummary]);

  useEffect(() => {
    if (autoFetch) {
      fetchSummary();
    }
  }, [autoFetch, fetchSummary]);

  return {
    data,
    loading,
    error,
    fetchSummary,
    refresh
  };
};

/**
 * Hook for getting default summary (task, monthly, frequency)
 */
export const useDefaultSummary = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchDefaultSummary = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const result = await getDefaultSummary();
      setData(result);
      return result;
    } catch (err) {
      setError(err.message);
      console.error('Default summary fetch error:', err);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDefaultSummary();
  }, [fetchDefaultSummary]);

  return {
    data,
    loading,
    error,
    refresh: fetchDefaultSummary
  };
};

/**
 * Hook for getting activity summary
 */
export const useActivitySummary = (range = 'monthly', sort = 'frequency') => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchActivitySummary = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const result = await getActivitySummary(range, sort);
      setData(result);
      return result;
    } catch (err) {
      setError(err.message);
      console.error('Activity summary fetch error:', err);
      return null;
    } finally {
      setLoading(false);
    }
  }, [range, sort]);

  useEffect(() => {
    fetchActivitySummary();
  }, [fetchActivitySummary]);

  return {
    data,
    loading,
    error,
    refresh: fetchActivitySummary
  };
};

/**
 * Hook for getting task summary
 */
export const useTaskSummary = (range = 'monthly', sort = 'frequency') => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchTaskSummary = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const result = await getTaskSummary(range, sort);
      setData(result);
      return result;
    } catch (err) {
      setError(err.message);
      console.error('Task summary fetch error:', err);
      return null;
    } finally {
      setLoading(false);
    }
  }, [range, sort]);

  useEffect(() => {
    fetchTaskSummary();
  }, [fetchTaskSummary]);

  return {
    data,
    loading,
    error,
    refresh: fetchTaskSummary
  };
};

/**
 * Hook for multiple summary types with switching capability
 */
export const useMultipleSummary = () => {
  const [currentType, setCurrentType] = useState('all');
  const [currentRange, setCurrentRange] = useState('monthly');
  const [currentSort, setCurrentSort] = useState('frequency');
  
  const { data, loading, error, fetchSummary } = useSummary({
    type: currentType,
    range: currentRange,
    sort: currentSort,
    autoFetch: true
  });

  const switchType = useCallback((newType) => {
    setCurrentType(newType);
  }, []);

  const switchRange = useCallback((newRange) => {
    setCurrentRange(newRange);
  }, []);

  const switchSort = useCallback((newSort) => {
    setCurrentSort(newSort);
  }, []);

  return {
    data,
    loading,
    error,
    currentType,
    currentRange,
    currentSort,
    switchType,
    switchRange,
    switchSort,
    refresh: fetchSummary
  };
};