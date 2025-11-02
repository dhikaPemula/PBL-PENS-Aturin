import defaultAvatar from '/assets/avatars/profile1.jpg';
import profile2 from '/assets/avatars/profile2.jpg';
import profile3 from '/assets/avatars/profile3.jpg';
import profile4 from '/assets/avatars/profile4.jpg';
import profile5 from '/assets/avatars/profile5.jpg';
import profile6 from '/assets/avatars/profile6.jpg';
import profile7 from '/assets/avatars/profile7.jpg';
import profile8 from '/assets/avatars/profile8.jpg';
import profile9 from '/assets/avatars/profile9.jpg';
import profile10 from '/assets/avatars/profile10.jpg';
import profile11 from '/assets/avatars/profile11.jpg';
import profile12 from '/assets/avatars/profile12.jpg';

export const avatarMap = {
  // Legacy filename format support
  'profile1.jpg': defaultAvatar,
  'profile2.jpg': profile2,
  'profile3.jpg': profile3,
  'profile4.jpg': profile4,
  'profile5.jpg': profile5,
  'profile6.jpg': profile6,
  'profile7.jpg': profile7,
  'profile8.jpg': profile8,
  'profile9.jpg': profile9,
  'profile10.jpg': profile10,
  'profile11.jpg': profile11,
  'profile12.jpg': profile12,
  
  // New standardized path format
  'assets/avatars/profile1.jpg': defaultAvatar,
  'assets/avatars/profile2.jpg': profile2,
  'assets/avatars/profile3.jpg': profile3,
  'assets/avatars/profile4.jpg': profile4,
  'assets/avatars/profile5.jpg': profile5,
  'assets/avatars/profile6.jpg': profile6,
  'assets/avatars/profile7.jpg': profile7,
  'assets/avatars/profile8.jpg': profile8,
  'assets/avatars/profile9.jpg': profile9,
  'assets/avatars/profile10.jpg': profile10,
  'assets/avatars/profile11.jpg': profile11,
  'assets/avatars/profile12.jpg': profile12,
};

// Function to get avatar source from path (supports both formats)
export const getAvatarSrc = (avatarPath) => {
  if (!avatarPath) return defaultAvatar;
  
  // Direct lookup first
  if (avatarMap[avatarPath]) {
    return avatarMap[avatarPath];
  }
  
  // Try extracting filename for legacy support
  const filename = avatarPath.split('/').pop();
  if (avatarMap[filename]) {
    return avatarMap[filename];
  }
  
  // Return default if no match
  return defaultAvatar;
};

export { defaultAvatar };
