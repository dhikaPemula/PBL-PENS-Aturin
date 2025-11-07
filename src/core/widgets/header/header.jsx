import React, { useRef, useState, useEffect, useLayoutEffect } from "react"
import { useNavigate } from "react-router-dom"
import styles from "./header.module.css"
import logoAturin from "/assets/home/logo-aturin.svg"
import homeIcon from "/assets/home/home.svg"
import taskIcon from "/assets/home/task-list.svg"
import activityIcon from "/assets/home/activity.svg"
import bellIcon from "/assets/home/bell.svg"
import arrowDownIcon from "/assets/home/arrow-down.svg"
import menuIcon from "/assets/home/menu.svg"
import logoutIcon from "/assets/home/log-out.svg"
import useBannerProfile from "../../hooks/useBannerProfile"
import useTask from "../../hooks/useTask"
import useActivity from "../../hooks/useActivity"
import { getAvatarSrc, defaultAvatar } from "../avatars/avatars"
import Menu from "../menu/menu"
import NotificationList from "../notificationlist/notification_list"
import Alert from "../alert/alert"
import ProfilePopup from "../ProfilePopup/ProfilePopup"
import EditProfilePopup from "../EditProfilePopup/editProfilePopup"
import UserPreference from "../../../features/user_preference/screen/user-preference"
import Toast from "../../widgets/toast/toast"
import { logoutUser } from "../../../features/auth/services/authService"
import { useAuth } from "../../auth/AuthContext";

function Header({ currentIndex: propCurrentIndex, setCurrentIndex: propSetCurrentIndex, onBannerHeightChange }) {
  const navigate = useNavigate()
  const { logout } = useAuth();
  const token = localStorage.getItem("token")
  const { banner, refreshBanner } = useBannerProfile(token)
  const { fetchDashboardSummary } = useTask()
  const { activities, fetchActivities } = useActivity()
  
  // State management
  const [menuOpen, setMenuOpen] = useState(false)
  const [notifOpen, setNotifOpen] = useState(false)
  const [showLogoutAlert, setShowLogoutAlert] = useState(false)
  const [showProfilePopup, setShowProfilePopup] = useState(false)
  const [showEditProfilePopup, setShowEditProfilePopup] = useState(false)
  const [isUserPreferenceOpen, setIsUserPreferenceOpen] = useState(false)
  const [showToast, setShowToast] = useState(false)
  const [toastConfig, setToastConfig] = useState({ title: '', message: '' })
  const [currentIndex, setCurrentIndex] = useState(propCurrentIndex || 0)
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 1280)
  const [showMobileNav, setShowMobileNav] = useState(false)
  const [bannerHeight, setBannerHeight] = useState(0)
  
  // User data and statistics
  const [userData, setUserData] = useState({
    name: "Nama Awal",
    email: "email@awal.com",
    avatar: defaultAvatar,
  })
  
  const [statistics, setStatistics] = useState({
    totalTasks: 0,
    completedTasks: 0,
    incompleteTasks: 0,
    lateTasks: 0,
    totalActivities: 0,
  })
  
  // Refs
  const arrowRef = useRef()
  const bellRef = useRef()
  const menuNavRef = useRef()

  // Update user data ketika banner berubah
  useEffect(() => {
    if (banner && banner.data && banner.data.user) {
      setUserData({
        name: banner.data.user.name || "Aturin Jaya",
        email: banner.data.user.email || "user@example.com",
        avatar: getAvatarSrc(banner.data.user.avatar),
      })
    }
  }, [banner])

  // Fetch statistics - hanya dijalankan sekali saat mount
  useEffect(() => {
    const fetchStats = async () => {
      try {
        // Fetch task statistics
        const taskResult = await fetchDashboardSummary()
        if (taskResult.success) {
          setStatistics(prev => ({
            ...prev,
            totalTasks: taskResult.data.total_tasks || 0,
            completedTasks: taskResult.data.completed_tasks || 0,
            incompleteTasks: taskResult.data.incomplete_tasks || 0,
            lateTasks: taskResult.data.late_tasks || 0,
          }))
        }
        
        // Fetch activity statistics
        await fetchActivities()
      } catch (error) {
        console.error("Error fetching statistics:", error)
      }
    }

    fetchStats()
  }, []) // Hapus dependency yang menyebabkan infinite loop

  // Update activity statistics ketika activities berubah
  useEffect(() => {
    setStatistics(prev => ({
      ...prev,
      totalActivities: activities.length || 0,
    }))
  }, [activities.length])

  // Sync with prop changes and update underline position
  useEffect(() => {
    if (propCurrentIndex !== undefined) {
      setCurrentIndex(propCurrentIndex)
    }
  }, [propCurrentIndex])

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 1280)
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  useLayoutEffect(() => {
    const updateUnderlinePosition = () => {
      if (!isMobile && menuNavRef.current) {
        const menuItems = menuNavRef.current.querySelectorAll("li")
        const activeItem = menuItems[currentIndex]

        if (activeItem) {
          const { offsetLeft, offsetWidth } = activeItem
          menuNavRef.current.style.setProperty("--underline-left", `${offsetLeft}px`)
          menuNavRef.current.style.setProperty("--underline-width", `${offsetWidth}px`)
        }
      }
    }

    updateUnderlinePosition()

    const timeout = setTimeout(updateUnderlinePosition, 10)

    return () => {
      clearTimeout(timeout)
    }
  }, [currentIndex, isMobile])

  useEffect(() => {
    if (!isMobile && menuNavRef.current) {
      const timeout = setTimeout(() => {
        const menuItems = menuNavRef.current.querySelectorAll("li")
        const activeItem = menuItems[currentIndex]

        if (activeItem) {
          const { offsetLeft, offsetWidth } = activeItem
          menuNavRef.current.style.setProperty("--underline-left", `${offsetLeft}px`)
          menuNavRef.current.style.setProperty("--underline-width", `${offsetWidth}px`)
        }
      }, 100)

      return () => clearTimeout(timeout)
    }
  }, [currentIndex, isMobile])

  useEffect(() => {
    const handleResizeAndReposition = () => {
      if (!isMobile && menuNavRef.current) {
        const menuItems = menuNavRef.current.querySelectorAll("li")
        const activeItem = menuItems[currentIndex]

        if (activeItem) {
          const { offsetLeft, offsetWidth } = activeItem
          menuNavRef.current.style.setProperty("--underline-left", `${offsetLeft}px`)
          menuNavRef.current.style.setProperty("--underline-width", `${offsetWidth}px`)
        }
      }
    }

    window.addEventListener("resize", handleResizeAndReposition)
    return () => window.removeEventListener("resize", handleResizeAndReposition)
  }, [currentIndex, isMobile])

  const handleLogout = async () => {
    try {
      await logoutUser()
      // Update auth context so app state updates immediately
      try {
        logout();
      } catch (err) {
        // Fallback: dispatch event that AuthProvider can listen to
        window.dispatchEvent(new CustomEvent('userLoggedOut'));
      }
      navigate("/")
    } catch (e) {
      // If API call fails, still perform local logout
      localStorage.removeItem("token")
      try {
        logout();
      } catch (err) {
        window.dispatchEvent(new CustomEvent('userLoggedOut'));
      }
      navigate("/")
    }
  }

  const handleAvatarClick = () => {
    setShowProfilePopup(true)
  }

  const handleEditProfile = () => {
    setShowProfilePopup(false)
    setShowEditProfilePopup(true)
  }

  const handleBackToProfile = () => {
    setShowEditProfilePopup(false)
    setShowProfilePopup(true)
  }

  // Handler untuk menyimpan perubahan profile
  const handleSaveProfile = async (updatedUserData) => {
    
    try {
      // Update local state immediately
      setUserData(updatedUserData)
      
      // TODO: Panggil API untuk update profile di server
      // const result = await updateUserProfile(updatedUserData)
      
      // Refresh banner data jika ada function refreshBanner
      if (refreshBanner) {
        await refreshBanner()
      }
      
      setShowEditProfilePopup(false)
    } catch (error) {
      console.error("Error saving profile:", error)
      // Handle error - bisa tampilkan toast/alert
    }
  };

  // Handle user preference
  const handleUserPreferenceClick = () => {
    setIsUserPreferenceOpen(true);
  };

  // Handle user preference save callback (optional)
  const handleUserPreferenceSave = (preferenceData) => {
    
    // Show success toast
    setToastConfig({
      title: 'Berhasil',
      message: 'Preferensi pengguna berhasil disimpan'
    });
    setShowToast(true);
  };

  // Handle show toast (callback untuk child components)
  const handleShowToast = (config) => {
    setToastConfig({
      title: config.title,
      message: config.message
    });
    setShowToast(true);
  };

  // Handle toast close
  const handleToastClose = () => {
    setShowToast(false);
  };

  // Handle banner height change
  const handleBannerHeightChange = (height) => {
    setBannerHeight(height);
    // Pass the height up to App component
    if (onBannerHeightChange) {
      onBannerHeightChange(height);
    }
  };

  if (isMobile) {
    const vw = Math.max(window.innerWidth, 320)
    const iconSize = Math.max(30, Math.min(36, vw * 0.08))
    const iconNotifSize = Math.max(28, Math.min(24, vw * 0.025))
    const logoHeight = Math.max(64, Math.min(32, vw * 0.09))
    const fontSize = Math.max(24, Math.min(36, vw * 0.045))
    const avatarSize = Math.max(32, Math.min(48, vw * 0.08))
    const iconMargin = Math.max(20, Math.min(40, vw * 0.6))

    return (
      <>
        <header
          className={styles.headerContainer}
          style={{
            width: "92vw",
            borderRadius: 9999,
            boxSizing: "border-box",
            position: "fixed",
            top: bannerHeight > 0 ? `${bannerHeight + 6}px` : '8px', // Tambah 6px margin jika ada banner
            left: 0,
            right: 0,
            zIndex: 50,
            background: "#fff",
            paddingLeft: "4vw",
            paddingRight: "4vw",
            marginLeft: "4vw",
            marginRight: "4vw",
            transition: 'top 0.3s ease-in-out',
          }}
        >
        <div style={{ display: "flex", alignItems: "center", gap: "4vw" }}>
          <img
            src={menuIcon || "/placeholder.svg"}
            alt="Menu"
            className={styles.menuIcon}
            style={{ width: iconSize, height: iconSize, cursor: "pointer" }}
            onClick={() => setShowMobileNav((v) => !v)}
          />
          <img
            src={logoAturin || "/placeholder.svg"}
            alt="logo aturin"
            className={styles.logoAturin}
            style={{
              width: "12.5vw",
              height: "12.5vw",
              minWidth: 24,
              minHeight: 24,
              maxWidth: 64,
              maxHeight: 64,
            }}
          />
          <span 
            className={styles.aturinText} 
            style={{ fontSize, cursor: 'pointer' }}
            onClick={() => navigate("/")}
          >
            Aturin
          </span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "4vw" }}>
          {/* <img
            ref={bellRef}
            src={bellIcon || "/placeholder.svg"}
            alt="Notifikasi"
            className={styles.bellIcon}
            style={{
              width: iconNotifSize,
              height: iconNotifSize,
              cursor: "pointer",
            }}
            onClick={() => setNotifOpen(true)}
          /> */}
          <NotificationList
            open={notifOpen}
            onClose={() => setNotifOpen(false)}
            anchorRef={bellRef}
          />
          <span className={styles.avatar} onClick={handleAvatarClick} style={{ cursor: "pointer" }}>
            <img src={userData.avatar || "/placeholder.svg"} alt="avatar" className={styles.avatarImage} />
          </span>
        </div>
        {showMobileNav && (
          <div className={styles.mobileNavPanel}>
            <nav className={styles.mobileNavContainer}>
              <button
                className={`${styles.mobileNavButton} ${currentIndex === 0 ? styles.mobileNavButtonActive : ""}`}
                onClick={() => {
                  const newIndex = 0
                  setCurrentIndex(newIndex)
                  propSetCurrentIndex && propSetCurrentIndex(newIndex)
                  setShowMobileNav(false)
                  navigate("/home")
                }}
              >
                <img
                  src={homeIcon || "/placeholder.svg"}
                  alt="Home"
                  className={`${styles.mobileNavIcon} ${currentIndex === 0 ? styles.mobileNavIconActive : ""}`}
                />
                Beranda
              </button>
              <button
                className={`${styles.mobileNavButton} ${currentIndex === 1 ? styles.mobileNavButtonActive : ""}`}
                onClick={() => {
                  const newIndex = 1
                  setCurrentIndex(newIndex)
                  propSetCurrentIndex && propSetCurrentIndex(newIndex)
                  setShowMobileNav(false)
                  navigate("/task")
                }}
              >
                <img
                  src={taskIcon || "/placeholder.svg"}
                  alt="Task"
                  className={`${styles.mobileNavIcon} ${currentIndex === 1 ? styles.mobileNavIconActive : ""}`}
                />
                Tugas
              </button>
              <button
                className={`${styles.mobileNavButton} ${currentIndex === 2 ? styles.mobileNavButtonActive : ""}`}
                onClick={() => {
                  const newIndex = 2
                  setCurrentIndex(newIndex)
                  propSetCurrentIndex && propSetCurrentIndex(newIndex)
                  setShowMobileNav(false)
                  navigate("/activity")
                }}
              >
                <img
                  src={activityIcon || "/placeholder.svg"}
                  alt="Activity"
                  className={`${styles.mobileNavIcon} ${currentIndex === 2 ? styles.mobileNavIconActive : ""}`}
                />
                Aktivitas
              </button>
              <button className={styles.mobileLogoutButton} onClick={() => setShowLogoutAlert(true)}>
                <img src={logoutIcon || "/placeholder.svg"} alt="Keluar" style={{ width: 22, height: 22 }} />
                Keluar
              </button>
            </nav>
          </div>
        )}
        <Alert
          isOpen={showLogoutAlert}
          onCancel={() => setShowLogoutAlert(false)}
          onSubmit={handleLogout}
          title="Upaya Keluar"
          message="Yakin, kamu mau keluar dari aturin? Jangan lupa untuk login."
          submitLabel="Keluar"
          cancelText="Batal"
        />
        <ProfilePopup
          isOpen={showProfilePopup}
          onClose={() => setShowProfilePopup(false)}
          user={userData}
          statistics={statistics}
          onEditProfile={handleEditProfile}
        />
        <EditProfilePopup
          isOpen={showEditProfilePopup}
          onClose={() => setShowEditProfilePopup(false)}
          onBack={handleBackToProfile}
          user={userData}
          statistics={statistics}
          onSave={handleSaveProfile}
          onShowToast={handleShowToast}
        />
        </header>
      </>
    )
  }

  return (
    <>
      <header 
        className={`${styles.headerContainer}`}
        style={{ 
          top: bannerHeight > 0 ? `${bannerHeight + 6}px` : '16px', // Tambah 6px margin jika ada banner
          transition: 'top 0.3s ease-in-out'
        }}
      >
      <div className={`${styles.leftSection}`}>
        <img
          src={logoAturin}
          alt="logo aturin"
          className={`${styles.logoAturin}`}
          onClick={() => navigate("/")}
        />
        <span 
          className={`${styles.aturinText}`}
          onClick={() => navigate("/")}
        >
          Aturin
        </span>
      </div>
      <nav className={`${styles.menuNav}`} ref={menuNavRef}>
        <ul className={`${styles.menuList}`}>
          <li
            className={`${currentIndex === 0 ? `${styles.menuItem} ${styles.menuItemActive}` : `${styles.menuItem}`}`}
            onClick={() => {
              const newIndex = 0
              setCurrentIndex(newIndex)
              propSetCurrentIndex && propSetCurrentIndex(newIndex)
              navigate("/home")
            }}
          >
            <img
              src={homeIcon || "/placeholder.svg"}
              alt="Home"
              className={`${styles.iconNav} ${currentIndex === 0 ? styles.iconActive : ""}`}
            />{" "}
            Beranda
          </li>
          <li
            className={`${currentIndex === 1 ? `${styles.menuItem} ${styles.menuItemActive}` : `${styles.menuItem}`}`}
            onClick={() => {
              const newIndex = 1
              setCurrentIndex(newIndex)
              propSetCurrentIndex && propSetCurrentIndex(newIndex)
              navigate("/task")
            }}
          >
            <img
              src={taskIcon || "/placeholder.svg"}
              alt="Task"
              className={`${styles.iconNav} ${currentIndex === 1 ? styles.iconActive : ""}`}
            />{" "}
            Tugas
          </li>
          <li
            className={`${currentIndex === 2 ? `${styles.menuItem} ${styles.menuItemActive}` : `${styles.menuItem}`}`}
            onClick={() => {
              const newIndex = 2
              setCurrentIndex(newIndex)
              propSetCurrentIndex && propSetCurrentIndex(newIndex)
              navigate("/activity")
            }}
          >
            <img
              src={activityIcon || "/placeholder.svg"}
              alt="Activity"
              className={`${styles.iconNav} ${currentIndex === 2 ? styles.iconActive : ""}`}
            />{" "}
            Aktivitas
          </li>
        </ul>
      </nav>
      <div className={styles.rightSection}>
        {/* <img
          ref={bellRef}
          src={bellIcon || "/placeholder.svg"}
          alt="Notifikasi"
          className={styles.bellIcon}
          onClick={() => setNotifOpen(true)}
        /> */}
        <NotificationList
          open={notifOpen}
          onClose={() => setNotifOpen(false)}
          anchorRef={bellRef}
        />
        <span className={styles.avatar} onClick={handleAvatarClick} style={{ cursor: "pointer" }}>
          <img src={userData.avatar || "/placeholder.svg"} alt="avatar" className={styles.avatarImage} />
        </span>
        <span className={styles.name}>{userData.name || "Aturin Jaya"}</span>
        <img
          ref={arrowRef}
          src={arrowDownIcon || "/placeholder.svg"}
          alt="arrow down"
          className={styles.arrowIcon}
          onClick={() => setMenuOpen(true)}
        />
        <Menu
          open={menuOpen}
          onClose={() => setMenuOpen(false)}
          anchorRef={arrowRef}
          onLogout={() => setShowLogoutAlert(true)}
          onPreferenceClick={handleUserPreferenceClick}
          onProfileClick={() => setShowProfilePopup(true)}
        />
      </div>
      <Alert
        isOpen={showLogoutAlert}
        onCancel={() => setShowLogoutAlert(false)}
        onSubmit={handleLogout}
        title="Upaya Keluar"
        message="Yakin, kamu mau keluar dari aturin? Jangan lupa untuk login."
        submitLabel="Keluar"
        cancelText="Batal"
      />
      <ProfilePopup
        isOpen={showProfilePopup}
        onClose={() => setShowProfilePopup(false)}
        user={userData}
        statistics={statistics}
        onEditProfile={handleEditProfile}
      />
      <EditProfilePopup
        isOpen={showEditProfilePopup}
        onClose={() => setShowEditProfilePopup(false)}
        onBack={handleBackToProfile}
        user={userData}
        statistics={statistics}
        onSave={handleSaveProfile}
        onShowToast={handleShowToast}
      />
      
      {/* User Preference Modal */}
      <UserPreference
        isOpen={isUserPreferenceOpen}
        onClose={() => setIsUserPreferenceOpen(false)}
        onSave={handleUserPreferenceSave}
      />
      
      {/* Toast Notification */}
      <Toast
        isOpen={showToast}
        title={toastConfig.title}
        message={toastConfig.message}
        onClose={handleToastClose}
        duration={3000}
      />
    </header>
    </>
  )
}
export default Header