"use client";

import useProfile from "../../hooks/useProfile";
import useTaskList from "../../hooks/useTaskList";
import useActivity from "../../hooks/useActivity";
import React from "react";
import PropTypes from "prop-types";
import styles from "./ProfilePopup.module.css";

const ProfilePopup = ({ isOpen, onClose, user, onEditProfile }) => {
  const { profile } = useProfile();
  const { tasks } = useTaskList(); // Menggunakan useTaskList untuk mendapatkan semua tasks
  const { fetchActivities, activities, loading: activityLoading, error: activityError } = useActivity();

  // Hitung statistik tugas berdasarkan task_status langsung dari data tasks
  const taskStats = React.useMemo(() => {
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

  // Menggunakan useMemo untuk menghitung activity stats secara efisien
  const activityStats = React.useMemo(() => ({
    totalActivities: activities.length || 0,
  }), [activities.length]);

  // Fetch activities hanya ketika popup terbuka dan data belum ada
  React.useEffect(() => {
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
  }, [isOpen, activities.length, fetchActivities]); // Fetch hanya jika popup buka dan data kosong

  if (!isOpen) return null;

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.popup} onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className={styles.header}>
          <h2 className={styles.title}>Profile Pengguna</h2>
          <div className={styles.flexCol}>
            <button className={styles.editButton} onClick={onEditProfile}>
              Ubah Profile
            </button>
            <button className={styles.closeButton} onClick={onClose}>
              ✕
            </button>
          </div>
        </div>

        {/* User Info */}
        <div className={styles.userInfo}>
          <div className={styles.avatar}>
            <img src={user.avatar || "/placeholder.svg"} alt={user.name} />
          </div>
          <div className={styles.userDetails}>
            <h3 className={styles.userName}>{profile.name}</h3>
            <p className={styles.userEmail}>{profile.email}</p>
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
              <span className={`${styles.statNumber} ${styles.completed}`}>
                {taskStats.completedTasks}
              </span>
              <span className={styles.statLabel}>Selesai</span>
            </div>
            <div className={styles.statItem}>
              <span className={`${styles.statNumber} ${styles.incomplete}`}>
                {taskStats.incompleteTasks}
              </span>
              <span className={styles.statLabel}>Belum Selesai</span>
            </div>
            <div className={styles.statItem}>
              <span className={`${styles.statNumber} ${styles.late}`}>
                {taskStats.lateTasks}
              </span>
              <span className={styles.statLabel}>Terlambat</span>
            </div>
          </div>
        </div>

        {/* Activity Statistics */}
        <div className={styles.section}>
          <h4 className={styles.sectionTitle}>Statistik Aktivitas</h4>
          <div className={styles.activityStat}>
            <span className={styles.activityNumber}>
              {activityLoading || activityError ? "..." : activityStats.totalActivities}
            </span>
            <span className={styles.activityLabel}>Total Aktivitas</span>
          </div>
        </div>
      </div>
    </div>
  );
};

ProfilePopup.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  user: PropTypes.shape({
    name: PropTypes.string.isRequired,
    email: PropTypes.string.isRequired,
    avatar: PropTypes.string.isRequired,
  }).isRequired,
  onEditProfile: PropTypes.func.isRequired,
};

export default ProfilePopup;
