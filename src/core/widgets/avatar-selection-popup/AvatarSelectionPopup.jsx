"use client";

import React, { useState } from "react";
import PropTypes from "prop-types";
import styles from "./AvatarSelectionPopup.module.css";
import { getAvatarSrc } from "../avatars/avatars";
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
  // Map avatar imports to standardized paths for backend compatibility
  const avatarMappings = [
    { src: avatar1, path: "assets/avatars/profile1.jpg" },
    { src: avatar2, path: "assets/avatars/profile2.jpg" },
    { src: avatar3, path: "assets/avatars/profile3.jpg" },
    { src: avatar4, path: "assets/avatars/profile4.jpg" },
    { src: avatar5, path: "assets/avatars/profile5.jpg" },
    { src: avatar6, path: "assets/avatars/profile6.jpg" },
    { src: avatar7, path: "assets/avatars/profile7.jpg" },
    { src: avatar8, path: "assets/avatars/profile8.jpg" },
    { src: avatar9, path: "assets/avatars/profile9.jpg" },
    { src: avatar10, path: "assets/avatars/profile10.jpg" },
    { src: avatar11, path: "assets/avatars/profile11.jpg" },
    { src: avatar12, path: "assets/avatars/profile12.jpg" },
  ];

  // Function to get avatar src from standardized path
  const getAvatarSrcFromPath = (path) => {
    const mapping = avatarMappings.find(m => m.path === path);
    return mapping ? mapping.src : avatarMappings[0].src;
  };

  // Function to get standardized path from avatar src
  const getPathFromAvatarSrc = (src) => {
    const mapping = avatarMappings.find(m => m.src === src);
    return mapping ? mapping.path : avatarMappings[0].path;
  };

  // Initialize selected avatar - find the matching src for the current avatar path
  const getCurrentAvatarSrc = () => {
    if (!currentAvatar) return avatarMappings[0].src;
    
    // If currentAvatar is already a src (webpack path), find the corresponding path
    const mapping = avatarMappings.find(m => m.src === currentAvatar);
    if (mapping) return mapping.src;
    
    // If currentAvatar is a path, find the corresponding src
    return getAvatarSrc(currentAvatar);
  };
  
  const [selectedAvatar, setSelectedAvatar] = useState(getCurrentAvatarSrc());

  if (!isOpen) return null;

  const handleSelectAvatar = () => {
    // Send the standardized path to the backend instead of the webpack src
    const avatarPath = getPathFromAvatarSrc(selectedAvatar);
    onSelectAvatar(avatarPath);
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
          {avatarMappings.map((avatarMapping, index) => (
            <div
              key={index}
              className={`${styles.avatarOption} ${selectedAvatar === avatarMapping.src ? styles.selected : ""}`}
              onClick={() => setSelectedAvatar(avatarMapping.src)}
            >
              <img src={avatarMapping.src || "/placeholder.svg"} alt={`Avatar ${index + 1}`} />
              {selectedAvatar === avatarMapping.src && <div className={styles.checkmark}>✓</div>}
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
