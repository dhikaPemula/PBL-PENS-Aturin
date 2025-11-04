# Google OAuth Username Trimming - Frontend Implementation

## Overview

Implementasi frontend-only untuk membatasi username dari Google OAuth menjadi maksimal 20 karakter. Solusi ini bekerja dengan memproses username setelah user berhasil login via Google OAuth dan kemudian mengupdate profile melalui API.

## How It Works

1. **User Login**: User klik "Lanjutkan dengan Google"
2. **Google OAuth**: Redirect ke Google → Backend OAuth → Redirect kembali dengan token
3. **Token Processing**: Frontend detect Google OAuth token
4. **Profile Check**: Ambil profile user dari API  
5. **Username Trimming**: Jika nama > 20 karakter, trim menggunakan strategi yang pintar
6. **Profile Update**: Update nama via API `editProfile`

## Implementation Details

### Files Modified/Created:

1. **`/src/core/utils/userUtils.js`** - Utility functions untuk format username
2. **`/src/core/services/googleUsernameService.js`** - Service untuk handle processing
3. **`/src/App.jsx`** - TokenHandler untuk intercept Google OAuth callback
4. **`/src/core/hooks/useGoogleCalendarBanner.js`** - Export helper functions
5. **`/src/core/utils/testGoogleUsername.js`** - Test cases (development)

### Trimming Strategy:

```javascript
// Contoh trimming:
"John Doe" → "John Doe" (15 chars, tidak berubah)
"Christopher Alexander Hamilton" → "Christopher" (11 chars)  
"Bartholomewverylongfirstname" → "Bartholomewverylong" (20 chars)
"" → "User" (default untuk nama kosong)
```

## Testing

### Manual Testing:

1. **Development Console**:
```javascript
// Jalankan test utility functions
window.testGoogleUsername.all()

// Test individual functions
window.testGoogleUsername.run()
window.testGoogleUsername.smart()
window.testGoogleUsername.email()
```

2. **Debug Google OAuth**:
```javascript
// Setelah login Google, check debug tools
window.debugGoogleUsername.check() // Cek status username
window.debugGoogleUsername.process() // Manual trigger processing
```

### Test Scenarios:

1. **Login dengan nama pendek** (< 20 chars)
   - Expected: Nama tetap tidak berubah

2. **Login dengan nama panjang** (> 20 chars)  
   - Expected: Nama otomatis di-trim ke 20 karakter
   - Check database: Nama harus sudah terupdate

3. **Login ulang dengan nama yang sama**
   - Expected: Tidak ada processing ulang (sudah <= 20 chars)

## Configuration

### Environment Variables:
```env
VITE_API_BASE_URL=https://aturin-app.com/api/v1
VITE_GOOGLE_CLIENT_ID=your_google_client_id  
VITE_GOOGLE_API_KEY=your_google_api_key
```

### Backend API Requirements:

- `GET /profile/me` - Get user profile
- `PATCH /profile/edit` - Update user profile
- Support for `name` field update

## Error Handling

- **API Error**: Processing gagal → Login tetap berhasil, log error
- **Token Invalid**: Skip processing → Login normal
- **Network Error**: Retry logic atau skip → User tetap bisa login

## Development Notes

### Debug Mode:
Saat `import.meta.env.DEV = true`, tersedia debug tools di `window.debugGoogleUsername`

### Logging:
```javascript
console.log('🔍 Processing Google username...')  // Processing start
console.log('✅ Username already valid')          // No update needed  
console.log('🔄 Updating username...')           // Update in progress
console.log('✅ Username updated successfully')   // Update complete
console.error('❌ Error processing username')     // Error occurred
```

### Performance:
- Processing dijalankan dengan `setTimeout(100ms)` untuk avoid blocking login
- Hanya jalan untuk Google OAuth token (detect via JWT payload)
- Single API call untuk update profile

## Rollback Plan

Jika ada issues, bisa disable dengan:

1. **Comment out TokenHandler processing**:
```javascript
// await handleGoogleUsernameCheck(token); // Disable processing
```

2. **Or add feature flag**:
```javascript
const ENABLE_GOOGLE_USERNAME_TRIMMING = false;
if (ENABLE_GOOGLE_USERNAME_TRIMMING) {
  await handleGoogleUsernameCheck(token);
}
```

## Future Improvements

1. **User Notification**: Toast message saat nama di-trim
2. **Settings**: Allow user customize trimming preferences  
3. **Analytics**: Track trimming frequency
4. **Backup**: Keep original name di field terpisah