import React, { useRef, useEffect } from 'react';
import useProfile from '../../hooks/useProfile';
import { getAvatarSrc } from '../avatars/avatars';
import User from '/assets/home/user.svg';
import logoutIcon from '/assets/home/log-out.svg';
import styles from './menu.module.css';

function Menu({ open, onClose, anchorRef, onLogout, onPreferenceClick, isPreferenceLoading, onProfileClick }) {
  const { profile, loading, error, refreshProfile } = useProfile();
  const popupRef = useRef(null);

  // Position menu when opened
  useEffect(() => {
    if (open && anchorRef?.current && popupRef.current) {
      const anchorRect = anchorRef.current.getBoundingClientRect();
      const popup = popupRef.current;
      popup.style.position = 'fixed';
      popup.style.top = `${anchorRect.bottom + 8}px`;
      popup.style.right = `${window.innerWidth - anchorRect.right}px`;
    }
  }, [open, anchorRef]);

  // Refresh profile data when menu opens
  useEffect(() => {
    if (open) {
      refreshProfile();
    }
  }, [open, refreshProfile]);

  if (!open) return null;

  return (
    <div className={styles.menuOverlay} onClick={onClose}>
      <div
        className={styles.menuPopup}
        ref={popupRef}
        onClick={e => e.stopPropagation()}
      >
        {profile && (
          <div 
            className={styles.profileInfo}
            onClick={() => {
              onClose();
              onProfileClick && onProfileClick();
            }}
            style={{ cursor: 'pointer' }}
            role="button"
            tabIndex={0}
          >
            <img
              src={getAvatarSrc(profile.avatar)}
              alt="avatar"
            />
            <div className={styles.profileDetail}>
              <div className={styles.profileName}>{profile.name}</div>
              <div className={styles.profileEmail}>{profile.email}</div>
            </div>
          </div>
        )}
        <div className={styles.menuDivider} />
    
        <div 
          className={styles.menuAction} 
          tabIndex={0} 
          role="button"
          onClick={() => {
            if (!isPreferenceLoading) {
              onClose();
              onPreferenceClick && onPreferenceClick();
            }
          }}
          style={{ opacity: isPreferenceLoading ? 0.6 : 1, cursor: isPreferenceLoading ? 'not-allowed' : 'pointer' }}
        >
          <img src={User} alt="settings" className={styles.menuActionIcon} />
          <span className={styles.menuActionTextSettings}>
            {isPreferenceLoading ? 'Memuat...' : 'Preferensi'}
          </span>
        </div>
        
        <div 
          className={styles.menuAction} 
          tabIndex={0} 
          role="button"
          onClick={() => {
            onClose();
            onLogout && onLogout();
          }}
        >
          <img src={logoutIcon} alt="logout" className={styles.menuActionIcon} />
          <span className={styles.menuActionTextOut}>Keluar</span>
        </div>
      </div>
    </div>
  );
}
export default Menu;