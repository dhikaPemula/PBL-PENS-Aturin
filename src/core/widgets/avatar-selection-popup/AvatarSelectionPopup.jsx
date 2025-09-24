"use client";

import React, { useState } from "react";
import PropTypes from "prop-types";
import styles from "./AvatarSelectionPopup.module.css";
import avatar1 from "../../../../public/assets/avatars/profile1.jpg";
import avatar2 from "../../../../public/assets/avatars/profile2.jpg";
import avatar3 from "../../../../public/assets/avatars/profile3.jpg";
import avatar4 from "../../../../public/assets/avatars/profile4.jpg";
import avatar5 from "../../../../public/assets/avatars/profile5.jpg";
import avatar6 from "../../../../public/assets/avatars/profile6.jpg";
import avatar7 from "../../../../public/assets/avatars/profile7.jpg";
import avatar8 from "../../../../public/assets/avatars/profile8.jpg";
import avatar9 from "../../../../public/assets/avatars/profile9.jpg";
import avatar10 from "../../../../public/assets/avatars/profile10.jpg";
import avatar11 from "../../../../public/assets/avatars/profile11.jpg";
import avatar12 from "../../../../public/assets/avatars/profile12.jpg";

const AvatarSelectionPopup = ({ isOpen, onClose, onSelectAvatar, currentAvatar }) => {
  const avatarOptions = [
    avatar1,
    avatar2,
    avatar3,
    avatar4,
    avatar5,
    avatar6,
    avatar7,
    avatar8,
    avatar9,
    avatar10,
    avatar11,
    avatar12,   
  ];

  const [selectedAvatar, setSelectedAvatar] = useState(currentAvatar || avatarOptions[0]);

  if (!isOpen) return null;

  const handleSelectAvatar = () => {
    onSelectAvatar(selectedAvatar);
    onClose();
  };

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.popup} onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className={styles.header}>
          <h2 className={styles.title}>Pilih Avatar</h2>
          <button className={styles.closeButton} onClick={onClose}>
            ✕
          </button>
        </div>

        {/* Avatar Grid */}
        <div className={styles.avatarGrid}>
          {avatarOptions.map((avatar, index) => (
            <div
              key={index}
              className={`${styles.avatarOption} ${selectedAvatar === avatar ? styles.selected : ""}`}
              onClick={() => setSelectedAvatar(avatar)}
            >
              <img src={avatar || "/placeholder.svg"} alt={`Avatar ${index + 1}`} />
              {selectedAvatar === avatar && <div className={styles.checkmark}>✓</div>}
            </div>
          ))}
        </div>

        {/* Action Buttons */}
        <div className={styles.actionButtons}>
          <button className={styles.cancelButton} onClick={onClose}>
            Batal
          </button>
          <button className={styles.selectButton} onClick={handleSelectAvatar}>
            Pilih Avatar
          </button>
        </div>
      </div>
    </div>
  );
};

AvatarSelectionPopup.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  onSelectAvatar: PropTypes.func.isRequired,
  currentAvatar: PropTypes.string,
};

export default AvatarSelectionPopup;
