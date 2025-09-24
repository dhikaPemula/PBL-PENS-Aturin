"use client"

import { useState, useEffect, useCallback } from "react"
import { getUserProfile, updateUserProfile } from "../services/api/profile_api_service"

const useProfile = () => {
  const [profile, setProfile] = useState({})
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  // Fetch profile from API
  const fetchProfile = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      
      const result = await getUserProfile()
      
      if (result.success) {
        setProfile(result.data || {})
        console.log("Profile loaded:", result.data)
      } else {
        throw new Error(result.error || "Gagal memuat profile")
      }
      
    } catch (err) {
      console.error("Error fetching profile:", err)
      setError(err.message || "Gagal memuat profil. Silakan coba lagi.")
      setProfile({})
    } finally {
      setLoading(false)
    }
  }, [])

  // Update profile via API
  const updateProfile = useCallback(async (profileData) => {
    try {
      setLoading(true)
      setError(null)
      
      console.log("Updating profile with data:", profileData)
      
      // Backend hanya menerima 'name' dan 'avatar', tidak ada 'email'
      // Email tidak bisa diubah dari endpoint ini
      const updateData = {
        name: profileData.name,
      }
      
      // Hanya kirim avatar jika ada dan berubah
      if (profileData.avatar) {
        updateData.avatar = profileData.avatar
      }
      
      const result = await updateUserProfile(updateData)
      
      if (result.success) {
        // Update local state dengan data yang baru
        const updatedProfile = {
          ...profile,
          ...result.data
        }
        setProfile(updatedProfile)
        
        console.log("Profile updated successfully:", updatedProfile)
        
        return {
          success: true,
          data: updatedProfile,
          message: result.message || "Profile berhasil diperbarui"
        }
      } else {
        throw new Error(result.error || "Gagal mengupdate profile")
      }
      
    } catch (err) {
      console.error("Error updating profile:", err)
      const errorMessage = err.message || "Gagal mengupdate profil. Silakan coba lagi."
      setError(errorMessage)
      return {
        success: false,
        error: errorMessage
      }
    } finally {
      setLoading(false)
    }
  }, [profile])

  // Refresh profile data
  const refreshProfile = useCallback(async () => {
    await fetchProfile()
  }, [fetchProfile])

  // Clear error
  const clearError = useCallback(() => {
    setError(null)
  }, [])

  // Auto-fetch profile on mount
  useEffect(() => {
    const token = localStorage.getItem("token")
    if (token) {
      fetchProfile()
    }
  }, [fetchProfile])

  return {
    profile,
    loading,
    error,
    fetchProfile,
    updateProfile,
    refreshProfile,
    clearError,
  }
}

export default useProfile