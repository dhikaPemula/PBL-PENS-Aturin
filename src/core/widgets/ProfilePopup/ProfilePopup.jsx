"use client";

import useProfile from "../../hooks/useProfile";
import useTask from "../../hooks/useTask";
import useActivity from "../../hooks/useActivity";
import React from "react";
import PropTypes from "prop-types";
import styles from "./ProfilePopup.module.css";

const ProfilePopup = ({ isOpen, onClose, user, onEditProfile }) => {
  const { profile } = useProfile();
  const { fetchDashboardSummary, loading, error } = useTask();
  const { fetchActivities, activities, loading: activityLoading, error: activityError } = useActivity();

  const [dashboardStats, setDashboardStats] = React.useState({
    totalTasks: 0,
    completedTasks: 0,
    incompleteTasks: 0,
    lateTasks: 0,
  });

  const [activityStats, setActivityStats] = React.useState({
    totalActivities: 0,
  });

  React.useEffect(() => {
    const fetchStats = async () => {
      const result = await fetchDashboardSummary();
      if (result.success) {
        setDashboardStats({
          totalTasks: result.data.total_tasks || 0,
          completedTasks: result.data.completed_tasks || 0,
          incompleteTasks: result.data.incomplete_tasks || 0,
          lateTasks: result.data.late_tasks || 0,
        });
      }
    };

    fetchStats();
  }, [fetchDashboardSummary]);

  React.useEffect(() => {
    const fetchActivityStats = async () => {
      await fetchActivities();
      setActivityStats({
        totalActivities: activities.length || 0,
      });
    };

    fetchActivityStats();
  }, [fetchActivities, activities]);

  if (!isOpen) return null;

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.popup} onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className={styles.header}>
          <h2 className={styles.title}>Profile Pengguna</h2>
          <div className={styles.flexCol}>
            <button className={styles.editButton} onClick={onEditProfile}>
              ✏️ Ubah Profile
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
              <span className={styles.statNumber}>{dashboardStats.totalTasks}</span>
              <span className={styles.statLabel}>Total Tugas</span>
            </div>
            <div className={styles.statItem}>
              <span className={`${styles.statNumber} ${styles.completed}`}>
                {dashboardStats.completedTasks}
              </span>
              <span className={styles.statLabel}>Selesai</span>
            </div>
            <div className={styles.statItem}>
              <span className={`${styles.statNumber} ${styles.incomplete}`}>
                {dashboardStats.incompleteTasks}
              </span>
              <span className={styles.statLabel}>Belum Selesai</span>
            </div>
            <div className={styles.statItem}>
              <span className={`${styles.statNumber} ${styles.late}`}>
                {dashboardStats.lateTasks}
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
