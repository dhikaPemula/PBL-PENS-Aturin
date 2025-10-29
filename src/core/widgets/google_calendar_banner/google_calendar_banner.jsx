import React, { useState } from 'react';
import styles from './google_calendar_banner.module.css';
import googleCalendarService from '../../services/google_calendar_service';
import useGoogleCalendarBanner from '../../hooks/useGoogleCalendarBanner';
import calendarIcon from '../../../../public/assets/home/activity.svg';
import closeIcon from '../../../../public/assets/home/bell.svg';

function GoogleCalendarBanner({ onVisibilityChange, onHeightChange }) {
  const { showBanner, hideBanner, onConnect } = useGoogleCalendarBanner();
  const [isLoading, setIsLoading] = useState(false);

  // Notify parent when visibility changes
  React.useEffect(() => {
    if (onVisibilityChange) {
      onVisibilityChange(showBanner);
    }
    // Notify parent about banner height (64px when visible, 0 when hidden)
    if (onHeightChange) {
      onHeightChange(showBanner ? 64 : 0);
    }
  }, [showBanner, onVisibilityChange, onHeightChange]);

  const handleConnectClick = async () => {
    setIsLoading(true);
    try {
      await googleCalendarService.signIn();
      onConnect(); // This will hide the banner
    } catch (error) {
      console.error('Error connecting to Google Calendar:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDismiss = () => {
    hideBanner();
  };

  // Don't render if banner shouldn't be shown
  if (!showBanner) {
    return null;
  }

  return (
    <div className={styles.banner}>
      <div className={styles.content}>
        <div className={styles.iconSection}>
          <img src={calendarIcon} alt="Calendar" className={styles.calendarIcon} />
        </div>
        
        <div className={styles.textSection}>
          <h3 className={styles.title}>Hubungkan ke Google Calendar</h3>
          <p className={styles.message}>
            Sinkronkan tugas dan aktivitas Anda dengan Google Calendar untuk manajemen waktu yang lebih baik
          </p>
        </div>
        
        <div className={styles.actionSection}>
          <button
            onClick={handleConnectClick}
            disabled={isLoading}
            className={styles.connectButton}
          >
            {isLoading ? (
              <>
                <div className={styles.spinner}></div>
                Menghubungkan...
              </>
            ) : (
              'Hubungkan Sekarang'
            )}
          </button>
          
          <button
            onClick={handleDismiss}
            className={styles.dismissButton}
            aria-label="Tutup banner"
          >
            ✕
          </button>
        </div>
      </div>
    </div>
  );
}

export default GoogleCalendarBanner;