/**
 * Utility functions untuk memproses data user
 */

/**
 * Trim dan format username untuk Google OAuth
 * @param {string} name - Nama lengkap dari Google
 * @returns {string} Username yang sudah di-trim maksimal 20 karakter
 */
export const formatGoogleUsername = (name) => {
  if (!name) return 'User';
  
  // Remove extra whitespaces dan trim
  const cleanName = name.trim().replace(/\s+/g, ' ');
  
  // Jika kurang dari atau sama dengan 20 karakter, return as-is
  if (cleanName.length <= 20) {
    return cleanName;
  }
  
  // Jika lebih dari 20 karakter, coba ambil nama depan dulu
  const firstName = cleanName.split(' ')[0];
  
  // Jika nama depan sudah <= 20, gunakan nama depan
  if (firstName.length <= 20) {
    return firstName;
  }
  
  // Jika nama depan masih > 20, potong ke 20 karakter
  return firstName.substring(0, 20);
};

/**
 * Format username dengan strategi yang lebih pintar
 * @param {string} name - Nama lengkap dari Google
 * @returns {string} Username yang diformat dengan baik
 */
export const smartFormatGoogleUsername = (name) => {
  if (!name) return 'User';
  
  const cleanName = name.trim().replace(/\s+/g, ' ');
  
  if (cleanName.length <= 20) {
    return cleanName;
  }
  
  // Strategi 1: Ambil nama depan + inisial nama belakang
  const nameParts = cleanName.split(' ');
  if (nameParts.length > 1) {
    const firstName = nameParts[0];
    const lastInitial = nameParts[nameParts.length - 1][0];
    const formatted = `${firstName} ${lastInitial}.`;
    
    if (formatted.length <= 20) {
      return formatted;
    }
  }
  
  // Strategi 2: Potong nama depan ke 17 karakter + "..."
  const firstName = nameParts[0];
  if (firstName.length > 17) {
    return firstName.substring(0, 17) + '...';
  }
  
  // Fallback: potong ke 20 karakter
  return cleanName.substring(0, 20);
};

/**
 * Generate unique username jika diperlukan
 * @param {string} name - Nama dari Google
 * @param {string} email - Email dari Google
 * @returns {string} Username yang unik
 */
export const generateUniqueUsername = (name, email) => {
  const formattedName = formatGoogleUsername(name);
  
  // Jika nama sudah cocok, return
  if (formattedName.length <= 20) {
    return formattedName;
  }
  
  // Fallback: gunakan bagian awal email
  const emailPrefix = email.split('@')[0];
  if (emailPrefix.length <= 20) {
    return emailPrefix;
  }
  
  return emailPrefix.substring(0, 20);
};