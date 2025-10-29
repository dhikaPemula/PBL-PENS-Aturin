import axios from 'axios';

const BASE_URL = "https://aturin-app.com/api/v1";

// Helper: get token from localStorage
function getToken() {
  return localStorage.getItem('token');
}

/**
 * Summary API Service
 * Handles all API calls related to summary data
 */

/**
 * Get productivity summary data with optional filters
 * @param {Object} params - Query parameters
 * @param {string} params.type - Type filter: 'all', 'activity', 'task' (default: 'all')
 * @param {string} params.range - Time range: 'daily', 'weekly', 'monthly' (default: 'daily')
 * @param {string} params.sort - Sort by: 'duration', 'frequency' (default: 'frequency')
 * @returns {Promise<Object>} Productivity summary data with recommendations
 */
export const getProductivitySummary = async (params = {}) => {
  try {
    const queryParams = new URLSearchParams();
    
    // Add optional parameters if provided
    if (params.type) {
      queryParams.append('type', params.type);
    }
    if (params.range) {
      queryParams.append('range', params.range);
    }
    if (params.sort) {
      queryParams.append('sort', params.sort);
    }

    const queryString = queryParams.toString();
    const url = queryString ? `${BASE_URL}/summary/productivity?${queryString}` : `${BASE_URL}/summary/productivity`;
    
    const response = await axios.get(url, {
      headers: {
        'Authorization': `Bearer ${getToken()}`,
        'Content-Type': 'application/json',
      }
    });
    
    // Check for success based on your API response structure
    if (response.data && (response.data.status === "Berhasil" || response.data.success)) {
      return response.data; // Return the whole response
    } else {
      throw new Error(response.data?.message || 'Failed to fetch productivity summary data');
    }
  } catch (error) {
    console.error('Productivity Summary API Error:', error);
    
    if (error.response?.data?.message) {
      throw new Error(error.response.data.message);
    } else if (error.message) {
      throw new Error(error.message);
    } else {
      throw new Error('Gagal mengambil data ringkasan produktivitas');
    }
  }
};

/**
 * Get summary data with optional filters
 * @param {Object} params - Query parameters
 * @param {string} params.type - Type filter: 'all', 'activity', 'task' (default: 'task')
 * @param {string} params.range - Time range: 'daily', 'weekly', 'monthly' (default: 'monthly')
 * @param {string} params.sort - Sort by: 'duration', 'frequency' (default: 'frequency')
 * @returns {Promise<Object>} Summary data
 */
export const getSummary = async (params = {}) => {
  try {
    const queryParams = new URLSearchParams();
    
    // Add optional parameters if provided
    if (params.type) {
      queryParams.append('type', params.type);
    }
    if (params.range) {
      queryParams.append('range', params.range);
    }
    if (params.sort) {
      queryParams.append('sort', params.sort);
    }

    const queryString = queryParams.toString();
    const url = queryString ? `${BASE_URL}/summary?${queryString}` : `${BASE_URL}/summary`;
    
    const response = await axios.get(url, {
      headers: {
        'Authorization': `Bearer ${getToken()}`,
        'Content-Type': 'application/json',
      }
    });
    
    // Check for success based on your API response structure
    // Your API returns: { status: "Berhasil", message: "...", data: {...} }
    if (response.data && (response.data.status === "Berhasil" || response.data.success)) {
      return response.data; // Return the whole response, not just .data
    } else {
      throw new Error(response.data?.message || 'Failed to fetch summary data');
    }
  } catch (error) {
    console.error('Summary API Error:', error);
    
    if (error.response?.data?.message) {
      throw new Error(error.response.data.message);
    } else if (error.message) {
      throw new Error(error.message);
    } else {
      throw new Error('Gagal mengambil data ringkasan');
    }
  }
};

/**
 * Get summary with default parameters (task, monthly, frequency)
 * @returns {Promise<Object>} Summary data
 */
export const getDefaultSummary = async () => {
  return getSummary({
    type: 'task',
    range: 'monthly',
    sort: 'frequency'
  });
};

/**
 * Get activity summary
 * @param {string} range - Time range: 'daily', 'weekly', 'monthly'
 * @param {string} sort - Sort by: 'duration', 'frequency'
 * @returns {Promise<Object>} Activity summary data
 */
export const getActivitySummary = async (range = 'monthly', sort = 'frequency') => {
  return getSummary({
    type: 'activity',
    range,
    sort
  });
};

/**
 * Get task summary
 * @param {string} range - Time range: 'daily', 'weekly', 'monthly'
 * @param {string} sort - Sort by: 'duration', 'frequency'
 * @returns {Promise<Object>} Task summary data
 */
export const getTaskSummary = async (range = 'monthly', sort = 'frequency') => {
  return getSummary({
    type: 'task',
    range,
    sort
  });
};

/**
 * Get all summary data (both activities and tasks)
 * @param {string} range - Time range: 'daily', 'weekly', 'monthly'
 * @param {string} sort - Sort by: 'duration', 'frequency'
 * @returns {Promise<Object>} All summary data
 */
export const getAllSummary = async (range = 'monthly', sort = 'frequency') => {
  return getSummary({
    type: 'all',
    range,
    sort
  });
};

/**
 * Get daily summary
 * @param {string} type - Type: 'all', 'activity', 'task'
 * @returns {Promise<Object>} Daily summary data
 */
export const getDailySummary = async (type = 'all') => {
  return getSummary({
    type,
    range: 'daily',
    sort: 'frequency'
  });
};

/**
 * Get weekly summary
 * @param {string} type - Type: 'all', 'activity', 'task'
 * @returns {Promise<Object>} Weekly summary data
 */
export const getWeeklySummary = async (type = 'all') => {
  return getSummary({
    type,
    range: 'weekly',
    sort: 'frequency'
  });
};

/**
 * Get monthly summary
 * @param {string} type - Type: 'all', 'activity', 'task'
 * @returns {Promise<Object>} Monthly summary data
 */
export const getMonthlySummary = async (type = 'all') => {
  return getSummary({
    type,
    range: 'monthly',
    sort: 'frequency'
  });
};

/**
 * Get default productivity summary (all types, daily range, frequency sort)
 * @returns {Promise<Object>} Productivity summary data
 */
export const getDefaultProductivitySummary = async () => {
  return getProductivitySummary({
    type: 'all',
    range: 'daily',
    sort: 'frequency'
  });
};

/**
 * Get daily productivity summary
 * @param {string} type - Type: 'all', 'activity', 'task'
 * @param {string} sort - Sort by: 'duration', 'frequency'
 * @returns {Promise<Object>} Daily productivity summary data
 */
export const getDailyProductivitySummary = async (type = 'all', sort = 'frequency') => {
  return getProductivitySummary({
    type,
    range: 'daily',
    sort
  });
};

/**
 * Get weekly productivity summary
 * @param {string} type - Type: 'all', 'activity', 'task'
 * @param {string} sort - Sort by: 'duration', 'frequency'
 * @returns {Promise<Object>} Weekly productivity summary data
 */
export const getWeeklyProductivitySummary = async (type = 'all', sort = 'frequency') => {
  return getProductivitySummary({
    type,
    range: 'weekly',
    sort
  });
};

/**
 * Get monthly productivity summary
 * @param {string} type - Type: 'all', 'activity', 'task'
 * @param {string} sort - Sort by: 'duration', 'frequency'
 * @returns {Promise<Object>} Monthly productivity summary data
 */
export const getMonthlyProductivitySummary = async (type = 'all', sort = 'frequency') => {
  return getProductivitySummary({
    type,
    range: 'monthly',
    sort
  });
};

/**
 * Get activity recommendations with optional filters
 * @param {Object} params - Query parameters
 * @param {string} params.type - Type filter: 'all', 'activity', 'task' (default: 'all')
 * @param {string} params.range - Time range: 'daily', 'weekly', 'monthly' (default: 'daily')
 * @param {string} params.sort - Sort by: 'duration', 'frequency' (default: 'frequency')
 * @returns {Promise<Object>} Activity recommendations data
 */
export const getActivityRecommendations = async (params = {}) => {
  try {
    const queryParams = new URLSearchParams();
    
    // Add optional parameters if provided
    if (params.type) {
      queryParams.append('type', params.type);
    }
    if (params.range) {
      queryParams.append('range', params.range);
    }
    if (params.sort) {
      queryParams.append('sort', params.sort);
    }

    const queryString = queryParams.toString();
    const url = queryString ? `${BASE_URL}/summary/recommendations?${queryString}` : `${BASE_URL}/summary/recommendations`;
    
    const response = await axios.get(url, {
      headers: {
        'Authorization': `Bearer ${getToken()}`,
        'Content-Type': 'application/json',
      }
    });
    
    // Check for success based on your API response structure
    if (response.data && (response.data.status === "Berhasil" || response.data.success)) {
      return response.data; // Return the whole response
    } else {
      throw new Error(response.data?.message || 'Failed to fetch activity recommendations');
    }
  } catch (error) {
    console.error('Activity Recommendations API Error:', error);
    
    if (error.response?.data?.message) {
      throw new Error(error.response.data.message);
    } else if (error.message) {
      throw new Error(error.message);
    } else {
      throw new Error('Gagal mengambil rekomendasi aktivitas');
    }
  }
};

/**
 * Get default activity recommendations (all types, daily range, frequency sort)
 * @returns {Promise<Object>} Activity recommendations data
 */
export const getDefaultActivityRecommendations = async () => {
  return getActivityRecommendations({
    type: 'all',
    range: 'daily',
    sort: 'frequency'
  });
};

/**
 * Get daily activity recommendations
 * @param {string} type - Type: 'all', 'activity', 'task'
 * @param {string} sort - Sort by: 'duration', 'frequency'
 * @returns {Promise<Object>} Daily activity recommendations data
 */
export const getDailyActivityRecommendations = async (type = 'all', sort = 'frequency') => {
  return getActivityRecommendations({
    type,
    range: 'daily',
    sort
  });
};

/**
 * Get weekly activity recommendations
 * @param {string} type - Type: 'all', 'activity', 'task'
 * @param {string} sort - Sort by: 'duration', 'frequency'
 * @returns {Promise<Object>} Weekly activity recommendations data
 */
export const getWeeklyActivityRecommendations = async (type = 'all', sort = 'frequency') => {
  return getActivityRecommendations({
    type,
    range: 'weekly',
    sort
  });
};

/**
 * Get monthly activity recommendations
 * @param {string} type - Type: 'all', 'activity', 'task'
 * @param {string} sort - Sort by: 'duration', 'frequency'
 * @returns {Promise<Object>} Monthly activity recommendations data
 */
export const getMonthlyActivityRecommendations = async (type = 'all', sort = 'frequency') => {
  return getActivityRecommendations({
    type,
    range: 'monthly',
    sort
  });
};
