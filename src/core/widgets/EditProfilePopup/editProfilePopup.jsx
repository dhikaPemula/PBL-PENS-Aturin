"use client"

import { useState } from "react"
import PropTypes from "prop-types"
import styles from "./EditProfilePopup.module.css"
import AvatarSelection from "../avatar-selection-popup/AvatarSelectionPopup"
import useProfile from "../../hooks/useProfile";

const EditProfilePopup = ({ isOpen, onClose, onBack, user, statistics, onSave }) => {
  const [name, setName] = useState(user?.name || "")
  const [email, setEmail] = useState(user?.email || "")
  const [selectedAvatar, setSelectedAvatar] = useState(user?.avatar || "")
  const [showAvatarSelection, setShowAvatarSelection] = useState(false)

  if (!isOpen) return null

  const handleSave = () => {
    const updatedUser = { name, email, avatar: selectedAvatar };
    onSave(updatedUser); // Kirim data yang diperbarui ke komponen induk
    onClose();
  }

  const handleAvatarSelect = (avatar) => {
    setSelectedAvatar(avatar)
  }

  return (
    <>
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
              <img src={selectedAvatar || user?.avatar || "/placeholder.svg"} alt={user?.name || "Avatar"} />
            </div>
            <div className={styles.userDetails}>
              <h3 className={styles.userName}>{user?.name || "Nama tidak tersedia"}</h3>
              <p className={styles.userEmail}>{user?.email || "Email tidak tersedia"}</p>
            </div>
          </div>

          {/* Task Statistics */}
          <div className={styles.section}>
            <h4 className={styles.sectionTitle}>Statistik Tugas</h4>
            <div className={styles.statsGrid}>
              <div className={styles.statItem}>
                <span className={styles.statNumber}>{statistics?.totalTasks || 0}</span>
                <span className={styles.statLabel}>Total Tugas</span>
              </div>
              <div className={styles.statItem}>
                <span className={`${styles.statNumber} ${styles.completed}`}>{statistics?.completedTasks || 0}</span>
                <span className={styles.statLabel}>Selesai</span>
              </div>
              <div className={styles.statItem}>
                <span className={`${styles.statNumber} ${styles.incomplete}`}>{statistics?.incompleteTasks || 0}</span>
                <span className={styles.statLabel}>Belum Selesai</span>
              </div>
              <div className={styles.statItem}>
                <span className={`${styles.statNumber} ${styles.late}`}>{statistics?.lateTasks || 0}</span>
                <span className={styles.statLabel}>Terlambat</span>
              </div>
            </div>
          </div>

          {/* Activity Statistics */}
          <div className={styles.section}>
            <h4 className={styles.sectionTitle}>Statistik Aktivitas</h4>
            <div className={styles.activityStat}>
              <span className={styles.activityNumber}>{statistics?.totalActivities || 0}</span>
              <span className={styles.activityLabel}>Total Aktivitas</span>
            </div>
          </div>

          {/* Edit Form */}
          <div className={styles.section}>
            <h4 className={styles.sectionTitle}>Ubah Informasi</h4>
            <div className={styles.formGroup}>
              <label className={styles.label}>Nama</label>
              <input type="text" value={name} onChange={(e) => setName(e.target.value)} className={styles.input} />
            </div>
            <div className={styles.formGroup}>
              <label className={styles.label}>Email</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className={styles.input} />
            </div>
          </div>

          {/* Action Buttons */}
          <div className={styles.actionButtons}>
            <button className={styles.saveButton} onClick={handleSave}>
              💾 Simpan Perubahan
            </button>
            <button className={styles.cancelButton} onClick={onBack}>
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
    </>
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
    totalTasks: PropTypes.number.isRequired,
    completedTasks: PropTypes.number.isRequired,
    incompleteTasks: PropTypes.number.isRequired,
    lateTasks: PropTypes.number.isRequired,
    totalActivities: PropTypes.number.isRequired,
  }).isRequired,
  onSave: PropTypes.func.isRequired,
}

export default EditProfilePopup
