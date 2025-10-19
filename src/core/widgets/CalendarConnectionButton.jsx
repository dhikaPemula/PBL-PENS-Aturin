import { useState } from 'react';
import { useCalendar } from '../../core/context/CalendarContext';

const CalendarConnectionButton = ({ className = '', size = 'medium' }) => {
  const {
    calendarState,
    connectToCalendar,
    disconnectFromCalendar,
    toggleSync,
    clearError,
    isGoogleUser
  } = useCalendar();

  const [showMenu, setShowMenu] = useState(false);

  const handleConnect = async () => {
    try {
      clearError();
      await connectToCalendar();
      setShowMenu(false);
    } catch (error) {
      console.error('Failed to connect:', error);
    }
  };

  const handleDisconnect = async () => {
    try {
      await disconnectFromCalendar();
      setShowMenu(false);
    } catch (error) {
      console.error('Failed to disconnect:', error);
    }
  };

  const handleToggleSync = () => {
    toggleSync(!calendarState.syncEnabled);
  };

  // Check if user is logged in with Google account
  const userIsGoogleUser = isGoogleUser();

  // Size variants
  const sizeClasses = {
    small: 'px-3 py-2 text-sm',
    medium: 'px-4 py-2.5 text-base',
    large: 'px-6 py-3 text-lg'
  };

  const iconSizeClasses = {
    small: 'w-4 h-4',
    medium: 'w-5 h-5',
    large: 'w-6 h-6'
  };

  if (calendarState.isLoading) {
    return (
      <button
        disabled
        className={`${sizeClasses[size]} ${className} bg-gray-100 text-gray-400 rounded-lg border border-gray-200 flex items-center gap-2 transition-all duration-200 cursor-not-allowed`}
      >
        <svg className={`${iconSizeClasses[size]} animate-spin`} fill="none" viewBox="0 0 24 24">
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
        Loading...
      </button>
    );
  }

  if (!userIsGoogleUser) {
    return (
      <div className={`${className} bg-gray-50 text-gray-500 rounded-lg border border-gray-200 ${sizeClasses[size]} flex items-center gap-2 px-3 py-2`}> 
        <svg className={iconSizeClasses[size]} fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2C13.1 2 14 2.9 14 4C14 5.1 13.1 6 12 6C10.9 6 10 5.1 10 4C10 2.9 10.9 2 12 2ZM21 9V7L15 1H5C3.9 1 3 1.9 3 3V21C3 22.1 3.9 23 5 23H19C20.1 23 21 22.1 21 21V9H21ZM19 21H5V3H13V9H19V21Z"/>
        </svg>
        <div className="flex-1">
          <div className="text-sm">Belum terhubung</div>
          <div className="text-xs text-gray-400">Login dengan Google untuk mengaktifkan sinkronisasi kalender</div>
        </div>
        <button
          onClick={() => window.location.href = '/auth/login'}
          className="ml-2 bg-blue-50 text-blue-600 px-3 py-1 rounded-md text-sm"
        >
          Login
        </button>
      </div>
    );
  }

  if (!calendarState.isConnected) {
    return (
      <div className="relative">
        <button
          onClick={handleConnect}
          className={`${sizeClasses[size]} ${className} bg-blue-500 hover:bg-blue-600 text-white rounded-lg border border-blue-500 flex items-center gap-2 transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-sm hover:shadow-md`}
        >
          <svg className={iconSizeClasses[size]} fill="currentColor" viewBox="0 0 24 24">
            <path d="M19,3H5C3.9,3 3,3.9 3,5V19C3,20.1 3.9,21 5,21H19C20.1,21 21,20.1 21,19V5C21,3.9 20.1,3 19,3M19,19H5V8H19V19M19,6H5V5H19V6M7,9H17V10H7V9M7,11H17V12H7V11M7,13H17V14H7V13M7,15H13V16H7V15Z"/>
          </svg>
          <span>Hubungkan Google Calendar</span>
        </button>

        {calendarState.error && (
          <div className="absolute top-full left-0 mt-2 w-full bg-red-50 border border-red-200 rounded-lg p-3 text-red-700 text-sm z-50">
            <div className="flex items-start gap-2">
              <svg className="w-4 h-4 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12,2C17.53,2 22,6.47 22,12C22,17.53 17.53,22 12,22C6.47,22 2,17.53 2,12C2,6.47 6.47,2 12,2M15.59,7L12,10.59L8.41,7L7,8.41L10.59,12L7,15.59L8.41,17L12,13.41L15.59,17L17,15.59L13.41,12L17,8.41L15.59,7Z"/>
              </svg>
              <div>
                <p className="font-medium">Gagal terhubung</p>
                <p className="mt-1">{calendarState.error}</p>
                <button
                  onClick={clearError}
                  className="mt-2 text-red-600 hover:text-red-800 underline text-xs"
                >
                  Tutup
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // Connected state
  return (
    <div className="relative">
      <button
        onClick={() => setShowMenu(!showMenu)}
        className={`${sizeClasses[size]} ${className} bg-green-500 hover:bg-green-600 text-white rounded-lg border border-green-500 flex items-center gap-2 transition-all duration-200 shadow-sm hover:shadow-md`}
      >
        <svg className={iconSizeClasses[size]} fill="currentColor" viewBox="0 0 24 24">
          <path d="M9,10H7V12H9V10M13,10H11V12H13V10M17,10H15V12H17V10M19,3H18V1H16V3H8V1H6V3H5C3.89,3 3,3.9 3,5V19C3,20.1 3.89,21 5,21H19C20.1,21 21,20.1 21,19V5C21,3.9 20.1,3 19,3M19,19H5V8H19V19Z"/>
        </svg>
        <span>Terhubung ke Calendar</span>
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M7,10L12,15L17,10H7Z"/>
        </svg>
      </button>

      {showMenu && (
        <div className="absolute top-full right-0 mt-2 w-80 bg-white border border-gray-200 rounded-lg shadow-lg z-50 overflow-hidden">
          {/* User Info */}
          {calendarState.user && (
            <div className="px-4 py-3 border-b border-gray-100 bg-gray-50">
              <div className="flex items-center gap-3">
                {calendarState.user.imageUrl && (
                  <img
                    src={calendarState.user.imageUrl}
                    alt="Profile"
                    className="w-8 h-8 rounded-full"
                  />
                )}
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-gray-900 truncate">
                    {calendarState.user.name}
                  </p>
                  <p className="text-sm text-gray-500 truncate">
                    {calendarState.user.email}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Sync Toggle */}
          <div className="px-4 py-3 border-b border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-gray-900">Auto Sync</p>
                <p className="text-sm text-gray-500">Sinkronasi tugas & aktivitas</p>
              </div>
              <button
                onClick={handleToggleSync}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  calendarState.syncEnabled ? 'bg-blue-500' : 'bg-gray-200'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    calendarState.syncEnabled ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          </div>

          {/* Last Sync Info */}
          {calendarState.lastSyncTime && (
            <div className="px-4 py-2 text-xs text-gray-500 border-b border-gray-100">
              Terakhir sync: {new Date(calendarState.lastSyncTime).toLocaleString('id-ID')}
            </div>
          )}

          {/* Actions */}
          <div className="px-4 py-3">
            <button
              onClick={handleDisconnect}
              className="w-full text-left px-3 py-2 text-red-600 hover:bg-red-50 rounded-md transition-colors duration-200 flex items-center gap-2"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M16,17V14H9V10H16V7L21,12L16,17M14,2C15.11,2 16,2.89 16,4V6H14V4H5V20H14V18H16V20C16,21.11 15.11,22 14,22H5C3.89,22 3,21.11 3,20V4C3,2.89 3.89,2 5,2H14Z"/>
              </svg>
              Putuskan Koneksi
            </button>
          </div>
        </div>
      )}

      {/* Click outside to close menu */}
      {showMenu && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setShowMenu(false)}
        />
      )}
    </div>
  );
};

export default CalendarConnectionButton;