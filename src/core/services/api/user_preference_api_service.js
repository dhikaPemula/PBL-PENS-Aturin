import axios from "axios";

const BASE_URL = "https://aturin-app.com/api/v1/preferences";

// Helper: get token from localStorage
function getToken() {
  return localStorage.getItem('token');
}

// Transform frontend data to backend format
function transformToBackend(data) {
  console.log('🔄 Transforming frontend data to backend:', data);
  
  const backendData = {
    activity_frequency: parseInt(data.targetFrequency) || 1,
    sleep_preferences: [],
    focus_preferences: [],
    activity_preferences: []
  };
  
  // Transform sleep preferences
  Object.keys(data.sleepPeriods || {}).forEach(sleepType => {
    if (data.sleepPeriods[sleepType] && data.sleepTimes[sleepType]) {
      backendData.sleep_preferences.push({
        sleep_type: sleepType,
        sleep_preference_start_hour: data.sleepTimes[sleepType].jamTidur + ":00", // Add seconds
        sleep_preference_end_hour: data.sleepTimes[sleepType].jamBangun + ":00"   // Add seconds
      });
    }
  });
  
  // Transform focus preferences
  Object.keys(data.focusPeriods || {}).forEach(focusType => {
    if (data.focusPeriods[focusType]) {
      let focusStartHour, focusEndHour;
      
      // Map focus periods to specific times as per Laravel validation
      switch (focusType) {
        case 'pagi':
          focusStartHour = "06:00:00";
          focusEndHour = "11:59:59";
          break;
        case 'siang':
          focusStartHour = "12:00:00";
          focusEndHour = "17:59:59";
          break;
        case 'sore':
          focusStartHour = "18:00:00";
          focusEndHour = "21:59:59";
          break;
        case 'malam':
          focusStartHour = "22:00:00";
          focusEndHour = "05:59:59";
          break;
      }
      
      if (focusStartHour && focusEndHour) {
        backendData.focus_preferences.push({
          focus_type: focusType,
          focus_start_hour: focusStartHour,
          focus_end_hour: focusEndHour
        });
      }
    }
  });
  
  // Transform activity preferences (preferred categories)
  if (data.preferredCategories && data.preferredCategories.length > 0) {
    data.preferredCategories.forEach((category, index) => {
      backendData.activity_preferences.push({
        activity_category: category,
        priority: index + 1 // Priority starts from 1
      });
    });
  }
  
  console.log('✅ Transformed data for backend:', backendData);
  return backendData;
}

// Transform backend data to frontend format
function transformToFrontend(data) {
  console.log('🔄 Transforming backend data to frontend:', data);
  
  // Transform Laravel response to frontend format
  const transformedData = {
    id: data.id,
    targetFrequency: data.activity_frequency?.toString() || "",
    
    // Transform sleep preferences
    sleepPeriods: {},
    sleepTimes: {},
    
    // Transform focus preferences  
    focusPeriods: {},
    
    // Transform activity preferences (preferred categories)
    preferredCategories: [],
    
    // Default values for other fields
    workStartTime: "09:00",
    workEndTime: "17:00", 
    breakDuration: "60",
    maxTasksPerDay: "5",
    notificationEnabled: true,
    reminderTime: "10"
  };
  
  // Process sleep preferences
  if (data.sleep_preferences && data.sleep_preferences.length > 0) {
    data.sleep_preferences.forEach(sleep => {
      const sleepType = sleep.sleep_type; // 'siang' or 'malam'
      
      // Set sleep period as enabled
      transformedData.sleepPeriods[sleepType] = true;
      
      // Set sleep times (convert from HH:mm:ss to HH:mm)
      transformedData.sleepTimes[sleepType] = {
        jamTidur: sleep.sleep_preference_start_hour.substring(0, 5), // Remove seconds
        jamBangun: sleep.sleep_preference_end_hour.substring(0, 5)   // Remove seconds
      };
    });
  }
  
  // Set default sleep periods for unset types
  if (!transformedData.sleepPeriods.malam) {
    transformedData.sleepPeriods.malam = false;
    transformedData.sleepTimes.malam = { jamTidur: "22:00", jamBangun: "06:00" };
  }
  if (!transformedData.sleepPeriods.siang) {
    transformedData.sleepPeriods.siang = false;
    transformedData.sleepTimes.siang = { jamTidur: "13:00", jamBangun: "15:00" };
  }
  
  // Process focus preferences
  transformedData.focusPeriods = { pagi: false, siang: false, sore: false, malam: false };
  if (data.focus_preferences && data.focus_preferences.length > 0) {
    data.focus_preferences.forEach(focus => {
      const focusType = focus.focus_type; // 'pagi', 'siang', 'sore', 'malam'
      transformedData.focusPeriods[focusType] = true;
    });
  }
  
  // Process activity preferences (preferred categories)
  if (data.activity_preferences && data.activity_preferences.length > 0) {
    transformedData.preferredCategories = data.activity_preferences
      .sort((a, b) => a.priority - b.priority) // Sort by priority
      .map(activity => activity.activity_category);
  }
  
  console.log('✅ Transformed data for frontend:', transformedData);
  return transformedData;
}

// Get current user's preference
export async function getCurrentUserPreference() {
  console.log('🔍 Fetching current user preference...');
  
  try {
    const token = getToken();
    // Use GET /preferences/ untuk mendapatkan current user preference
    const res = await axios.get(`${BASE_URL}/`, {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/json',
      },
    });
    
    console.log('📥 Raw API response for current user preference:', res.data);
    
    if (res.data && res.data.data) {
      console.log('✅ Found user preference with ID:', res.data.data.id);
      const transformedData = transformToFrontend(res.data.data);
      console.log('✅ Successfully loaded user preference');
      return transformedData;
    }
    
    console.log('📭 No preference found for current user');
    return null;
  } catch (error) {
    if (error.response?.status === 404) {
      console.log('📭 No user preference found (404) - user will start fresh');
      return null; // No preference found
    }
    console.error('❌ Error getting user preference:', error);
    throw error;
  }
}

// Get specific user preference by ID
export async function getUserPreference(id) {
  const token = getToken();
  const res = await axios.get(`${BASE_URL}/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: 'application/json',
    },
  });
  
  if (res.data && res.data.data) {
    return transformToFrontend(res.data.data);
  }
  throw new Error('User preference not found');
}

// Create new user preference
export async function createUserPreference(data) {
  console.log('🆕 Creating new user preference...');
  
  try {
    const token = getToken();
    const backendData = transformToBackend(data);
    
    console.log('📤 Sending preference data to backend:', backendData);
    
    const res = await axios.post(`${BASE_URL}/`, backendData, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });
    
    console.log('📥 Create preference response:', res.data);
    
    if (res.data && res.data.data) {
      const transformedData = transformToFrontend(res.data.data);
      console.log('✅ Preference created successfully with ID:', res.data.data.id);
      return transformedData;
    }
    return res.data;
  } catch (error) {
    console.error('❌ Error creating user preference:', error);
    throw error;
  }
}

// Update user preference
export async function updateUserPreference(preferenceId, data) {
  console.log('🔄 Updating user preference with ID:', preferenceId);
  
  try {
    const token = getToken();
    const backendData = transformToBackend(data);
    
    console.log('📤 Sending update data to backend:', backendData);
    
    const res = await axios.patch(`${BASE_URL}/${preferenceId}`, backendData, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });
    
    console.log('📥 Update preference response:', res.data);
    
    if (res.data && res.data.data) {
      const transformedData = transformToFrontend(res.data.data);
      console.log('✅ Preference updated successfully');
      return transformedData;
    }
    return res.data;
  } catch (error) {
    console.error('❌ Error updating user preference:', error);
    throw error;
  }
}

// Delete user preference
export async function deleteUserPreference(id) {
  const token = getToken();
  const res = await axios.delete(`${BASE_URL}/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: 'application/json',
    },
  });
  return res.data;
}