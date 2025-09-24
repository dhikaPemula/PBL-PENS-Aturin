// services/api/profile_api_service.js

// Gunakan URL base yang sesuai dengan environment Anda
// Untuk development, biasanya Laravel berjalan di port 8000
const API_BASE_URL = "http://localhost:8000/api"

// Atau jika ingin dinamis berdasarkan domain saat ini:
// const API_BASE_URL = `${window.location.protocol}//${window.location.hostname}:8000/api`

// Helper function untuk handle API response
const handleApiResponse = async (response) => {
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}))
    throw new Error(errorData.message || `HTTP error! status: ${response.status}`)
  }
  return response.json()
}

// Get user profile - menggunakan endpoint /profile/me
export const getUserProfile = async () => {
  try {
    const token = localStorage.getItem("token")
    if (!token) {
      throw new Error("Token tidak ditemukan")
    }

    const response = await fetch(`${API_BASE_URL}/v1/profile/me`, {
      method: "GET",
      headers: {
        "Authorization": `Bearer ${token}`,
        "Content-Type": "application/json",
        "Accept": "application/json"
      }
    })

    const result = await handleApiResponse(response)
    
    return {
      success: result.success || true,
      data: result.data || result,
      message: result.message || "Profile berhasil dimuat"
    }
  } catch (error) {
    console.error("Error fetching user profile:", error)
    return {
      success: false,
      error: error.message || "Gagal memuat profile"
    }
  }
}

// Update user profile - menggunakan endpoint /profile/edit dengan method PATCH
export const updateUserProfile = async (profileData) => {
  try {
    const token = localStorage.getItem("token")
    if (!token) {
      throw new Error("Token tidak ditemukan")
    }

    // Backend hanya menerima 'name' dan 'avatar', tidak ada 'email'
    const requestData = {
      name: profileData.name,
    }
    
    // Hanya kirim avatar jika ada perubahan
    if (profileData.avatar) {
      requestData.avatar = profileData.avatar
    }

    const response = await fetch(`${API_BASE_URL}/v1/profile/edit`, {
      method: "PATCH",
      headers: {
        "Authorization": `Bearer ${token}`,
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify(requestData)
    })

    const result = await handleApiResponse(response)
    
    return {
      success: result.success || true,
      data: result.data || result,
      message: result.message || "Profile berhasil diperbarui"
    }
  } catch (error) {
    console.error("Error updating user profile:", error)
    return {
      success: false,
      error: error.message || "Gagal mengupdate profile"
    }
  }
}

// Get banner profile - menggunakan endpoint /profile/banner
export const getBannerProfile = async () => {
  try {
    const token = localStorage.getItem("token")
    if (!token) {
      throw new Error("Token tidak ditemukan")
    }

    const response = await fetch(`${API_BASE_URL}/v1/profile/banner`, {
      method: "GET",
      headers: {
        "Authorization": `Bearer ${token}`,
        "Content-Type": "application/json",
        "Accept": "application/json"
      }
    })

    const result = await handleApiResponse(response)
    
    return {
      success: result.success || true,
      data: result.data || result,
      message: result.message || "Banner profile berhasil dimuat"
    }
  } catch (error) {
    console.error("Error fetching banner profile:", error)
    return {
      success: false,
      error: error.message || "Gagal memuat banner profile"
    }
  }
}