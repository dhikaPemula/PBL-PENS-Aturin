/**
 * Service untuk menangani Google OAuth username processing
 */

import { formatGoogleUsername } from '../utils/userUtils.js';
import { getProfile, editProfile } from '../services/api/profile_api_service.js';
import { isGoogleOAuthToken } from '../hooks/useGoogleCalendarBanner.js';

/**
 * Proses dan trim username untuk Google OAuth user
 * @param {string} token - JWT token dari Google OAuth
 * @returns {Promise<boolean>} - True jika berhasil diproses
 */
export async function processGoogleUsername(token) {
  try {
    
    // Cek apakah ini token Google OAuth
    const isGoogleLogin = isGoogleOAuthToken(token);
    
    if (!isGoogleLogin) {
      return false;
    }

    
    // Ambil profile user dari backend
    const profile = await getProfile();
    
    if (!profile || !profile.name) {
      console.warn('⚠️ No profile name found to process');
      return false;
    }
    
    // Format username sesuai batasan 20 karakter
    const originalName = profile.name;
    const trimmedName = formatGoogleUsername(originalName);

    
    // Jika nama sudah sesuai, tidak perlu update
    if (originalName === trimmedName) {
      return true;
    }
    
    // Update profile dengan nama yang sudah di-trim
    
    const updateData = {
      name: trimmedName,
      avatar: profile.avatar || 'profile1.jpg' // Pertahankan avatar atau set default
    };
    
    const response = await editProfile(updateData);
    
    
    return true;
    
  } catch (error) {
    console.error('❌ Error processing Google username:', {
      message: error.message,
      stack: error.stack,
      response: error.response?.data
    });
    
    // Jangan throw error, biarkan login tetap berhasil
    return false;
  }
}

/**
 * Cek apakah user perlu username processing (untuk debugging)
 * @param {string} token - JWT token
 * @returns {Promise<Object>} - Info tentang status processing
 */
export async function checkGoogleUsernameStatus(token) {
  try {
    const isGoogleLogin = isGoogleOAuthToken(token);
    
    if (!isGoogleLogin) {
      return {
        needsProcessing: false,
        reason: 'Not a Google OAuth token'
      };
    }
    
    const profile = await getProfile();
    
    if (!profile?.name) {
      return {
        needsProcessing: false,
        reason: 'No profile name found'
      };
    }
    
    const trimmedName = formatGoogleUsername(profile.name);
    const needsUpdate = profile.name !== trimmedName;
    
    return {
      needsProcessing: needsUpdate,
      reason: needsUpdate ? 'Username exceeds 20 characters' : 'Username already valid',
      originalName: profile.name,
      trimmedName: trimmedName,
      originalLength: profile.name.length,
      trimmedLength: trimmedName.length
    };
    
  } catch (error) {
    return {
      needsProcessing: false,
      reason: 'Error checking status',
      error: error.message
    };
  }
}