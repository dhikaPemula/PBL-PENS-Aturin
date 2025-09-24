"use client"

import { useState, useEffect, useMemo } from "react"
import PropTypes from "prop-types"
import styles from "./EditProfilePopup.module.css"
import AvatarSelection from "../avatar-selection-popup/AvatarSelectionPopup"
import useProfile from "../../hooks/useProfile"
import useTaskList from "../../hooks/useTaskList"
import useActivity from "../../hooks/useActivity"
import { editProfile } from "../../services/api/profile_api_service"
import editIcon from "../../../../public/assets/task/edit.svg"

const EditProfilePopup = ({ isOpen, onClose, onBack, user, statistics, onSave, onShowToast }) => {
  const { profile, loading: profileLoading } = useProfile()
  const { tasks } = useTaskList() // Menggunakan useTaskList untuk mendapatkan semua tasks
  const { fetchActivities, activities } = useActivity()
  
  // Gunakan data dari useProfile hook sebagai prioritas utama, fallback ke props user
  const currentUser = profile || user
  
  const [name, setName] = useState(currentUser?.name || "")
  const [email, setEmail] = useState(currentUser?.email || "")
  const [selectedAvatar, setSelectedAvatar] = useState(currentUser?.avatar || "")
  const [showAvatarSelection, setShowAvatarSelection] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  // Update state ketika profile data berubah
  useEffect(() => {
    if (currentUser) {
      setName(currentUser.name || "")
      setEmail(currentUser.email || "")
      setSelectedAvatar(currentUser.avatar || "")
    }
  }, [currentUser])



  // Fetch activities ketika popup terbuka
  useEffect(() => {
    if (!isOpen) return;
    if (activities.length > 0) return; // Skip jika data sudah ada
    
    const fetchActivityStats = async () => {
      try {
        await fetchActivities();
      } catch (error) {
        console.error('Error fetching activities:', error);
      }
    };

    fetchActivityStats();
  }, [isOpen, activities.length, fetchActivities]);

  // Hitung statistik tugas berdasarkan task_status langsung dari data tasks
  const taskStats = useMemo(() => {
    if (!tasks || tasks.length === 0) {
      return {
        totalTasks: 0,
        completedTasks: 0,
        incompleteTasks: 0,
        lateTasks: 0,
      };
    }

    // Count berdasarkan task_status dari API, sama seperti di TaskCount
    const completed = tasks.filter(task => task.task_status === 'selesai').length;
    const incomplete = tasks.filter(task => task.task_status === 'belum_selesai').length;
    const late = tasks.filter(task => task.task_status === 'terlambat').length;

    return {
      totalTasks: tasks.length,
      completedTasks: completed,
      incompleteTasks: incomplete,
      lateTasks: late,
    };
  }, [tasks]);

  // Hitung statistik aktivitas
  const activityStats = useMemo(() => ({
    totalActivities: activities.length || 0,
  }), [activities.length])



  if (!isOpen) return null

  // Tampilkan loading jika profile masih dimuat
  if (profileLoading) {
    return (
      <div className={styles.overlay}>
        <div className={styles.popup}>
          <div className={styles.header}>
            <h2 className={styles.title}>Profile Pengguna</h2>
            <button className={styles.closeButton} onClick={onClose}>
              ✕
            </button>
          </div>
          <div style={{ textAlign: 'center', padding: '40px' }}>
            <p>Memuat data profil...</p>
          </div>
        </div>
      </div>
    )
  }

  const handleSave = async () => {
    try {
      setIsLoading(true)
      
      const profileData = {
        name,
        avatar: selectedAvatar
      }

      // Kirim data langsung ke API service
      const response = await editProfile(profileData)
      
      // Jika berhasil, panggil callback onSave dengan data yang sudah diupdate
      if (response && response.data) {
        onSave(response.data)
      } else {
        // Gabungkan data yang diupdate dengan data user yang ada
        onSave({ ...currentUser, ...profileData })
      }
      
      // Panggil callback untuk menampilkan toast di parent component
      if (onShowToast) {
        console.log('EditProfilePopup: Calling onShowToast for success')
        onShowToast({
          title: "Berhasil!",
          message: "Profil berhasil diperbarui"
        })
      } else {
        console.log('EditProfilePopup: onShowToast is not provided')
      }
      
      // Tutup popup
      onClose()
    } catch (error) {
      console.error('Error updating profile:', error)
      
      // Panggil callback untuk menampilkan toast error di parent component
      if (onShowToast) {
        console.log('EditProfilePopup: Calling onShowToast for error')
        onShowToast({
          title: "Gagal!",
          message: "Gagal memperbarui profil. Silakan coba lagi."
        })
      } else {
        console.log('EditProfilePopup: onShowToast is not provided')
      }
    } finally {
      setIsLoading(false)
    }
  }

  const handleAvatarSelect = (avatar) => {
    setSelectedAvatar(avatar)
  }

  return (
    <div>
      <div className={styles.overlay} onClick={(e) => e.stopPropagation() && onClose()}>
        <div className={styles.popup} onClick={(e) => e.stopPropagation()}>
          {/* Header */}
          <div className={styles.header}>
            <h2 className={styles.title}>Profile Pengguna</h2>
            <button className={styles.closeButton} onClick={onClose}>
              ✕
            </button>
          </div>

          {/* User Info */}
          <div className={styles.userInfo}>
            <div className={styles.avatar} onClick={() => setShowAvatarSelection(true)} style={{ cursor: "pointer" }}>
              <img src={selectedAvatar || currentUser?.avatar || "/placeholder.svg"} alt={currentUser?.name || "Avatar"} />
              <div className={styles.editIcon}>
                <img src={editIcon} alt="Edit" />
              </div>
            </div>
            <div className={styles.userDetails}>
              <h3 className={styles.userName}>{currentUser?.name || "Nama tidak tersedia"}</h3>
              <p className={styles.userEmail}>{currentUser?.email || "Email tidak tersedia"}</p>
            </div>
          </div>

          {/* Task Statistics */}
          <div className={styles.section}>
            <h4 className={styles.sectionTitle}>Statistik Tugas</h4>
            <div className={styles.statsGrid}>
              <div className={styles.statItem}>
                <span className={styles.statNumber}>{taskStats.totalTasks}</span>
                <span className={styles.statLabel}>Total Tugas</span>
              </div>
              <div className={styles.statItem}>
                <span className={`${styles.statNumber} ${styles.completed}`}>{taskStats.completedTasks}</span>
                <span className={styles.statLabel}>Selesai</span>
              </div>
              <div className={styles.statItem}>
                <span className={`${styles.statNumber} ${styles.incomplete}`}>{taskStats.incompleteTasks}</span>
                <span className={styles.statLabel}>Belum Selesai</span>
              </div>
              <div className={styles.statItem}>
                <span className={`${styles.statNumber} ${styles.late}`}>{taskStats.lateTasks}</span>
                <span className={styles.statLabel}>Terlambat</span>
              </div>
            </div>
          </div>

          {/* Activity Statistics */}
          <div className={styles.section}>
            <h4 className={styles.sectionTitle}>Statistik Aktivitas</h4>
            <div className={styles.activityStat}>
              <span className={styles.activityNumber}>{activityStats.totalActivities}</span>
              <span className={styles.activityLabel}>Total Aktivitas</span>
            </div>
          </div>

          {/* Edit Form */}
          <div className={styles.section}>
            <h4 className={styles.sectionTitle}>Ubah Informasi</h4>
            <div className={styles.formGroup}>
              <label className={styles.label}>Nama</label>
              <div className={styles.inputWrapper}>
                <input 
                  type="text" 
                  value={name} 
                  onChange={(e) => {
                    if (e.target.value.length <= 20) {
                      setName(e.target.value)
                    }
                  }} 
                  placeholder={currentUser?.name || "Masukkan nama Anda"}
                  maxLength="20"
                  className={styles.inputWithCounter} 
                />
                <small className={styles.characterCountInside}>{name.length}/20</small>
              </div>
            </div>
            <div className={styles.formGroup}>
              <label className={styles.label}>Email</label>
              <input 
                type="email" 
                value={email} 
                placeholder={currentUser?.email || "Email Anda"}
                className={styles.input}
                disabled
                readOnly
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className={styles.actionButtons}>
            <button 
              className={styles.saveButton} 
              onClick={handleSave}
              disabled={isLoading}
            >
              {isLoading ? 'Menyimpan...' : 'Simpan Perubahan'}
            </button>
            <button 
              className={styles.cancelButton} 
              onClick={onBack}
              disabled={isLoading}
            >
              Batal
            </button>
          </div>
        </div>
      </div>

      <AvatarSelection
        isOpen={showAvatarSelection}
        onClose={() => setShowAvatarSelection(false)}
        onSelectAvatar={handleAvatarSelect}
        currentAvatar={selectedAvatar}
      />


    </div>
  )
}

EditProfilePopup.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  onBack: PropTypes.func.isRequired,
  user: PropTypes.shape({
    name: PropTypes.string.isRequired,
    email: PropTypes.string.isRequired,
    avatar: PropTypes.string.isRequired,
  }).isRequired,
  statistics: PropTypes.shape({
    totalTasks: PropTypes.number,
    completedTasks: PropTypes.number,
    incompleteTasks: PropTypes.number,
    lateTasks: PropTypes.number,
    totalActivities: PropTypes.number,
  }), // Tidak required karena kita menggunakan localStats
  onSave: PropTypes.func.isRequired,
  onShowToast: PropTypes.func, // Optional callback untuk menampilkan toast
}

export default EditProfilePopup
