import { createContext, useContext, useState, useEffect } from 'react';
import googleCalendarService from '../services/google_calendar_service';
import { getProfile } from '../services/api/profile_api_service';

const CalendarContext = createContext();

export const CalendarProvider = ({ children }) => {
  const [calendarState, setCalendarState] = useState({
    isConnected: false,
    isLoading: false,
    user: null,
    lastSyncTime: null,
    syncEnabled: false,
    error: null
  });

  // Initialize calendar service on mount
  useEffect(() => {
    initializeCalendar();
  }, []);

  const initializeCalendar = async () => {
    try {
      setCalendarState(prev => ({ ...prev, isLoading: true, error: null }));
      
      await googleCalendarService.initialize();
      
      // Check current sign-in status
      const status = googleCalendarService.getSignInStatus();
      
      setCalendarState(prev => ({
        ...prev,
        isConnected: status.isSignedIn,
        user: status.user,
        isLoading: false,
        syncEnabled: status.isSignedIn && getSyncPreference()
      }));

      // Try to fetch profile from backend to detect whether account is Google-backed
      try {
        const profile = await getProfile();
        setCalendarState(prev => ({
          ...prev,
          authUser: profile
        }));
      } catch (err) {
        // ignore profile fetch errors (user might not be logged in yet)
        console.debug('Could not fetch profile for calendar context:', err.message || err);
      }

      console.log('✅ Calendar initialized:', status);
    } catch (error) {
      console.error('❌ Failed to initialize calendar:', error);
      setCalendarState(prev => ({
        ...prev,
        isLoading: false,
        error: error.message || 'Failed to initialize Google Calendar. Please check your internet connection and API configuration.'
      }));
    }
  };

  const connectToCalendar = async () => {
    try {
      setCalendarState(prev => ({ ...prev, isLoading: true, error: null }));
      
      const user = await googleCalendarService.signIn();
      
      setCalendarState(prev => ({
        ...prev,
        isConnected: true,
        user: {
          name: user.getBasicProfile().getName(),
          email: user.getBasicProfile().getEmail(),
          imageUrl: user.getBasicProfile().getImageUrl()
        },
        isLoading: false,
        syncEnabled: true
      }));

      // Save sync preference
      setSyncPreference(true);
      
      console.log('✅ Connected to Google Calendar');
      return user;
    } catch (error) {
      console.error('❌ Failed to connect to calendar:', error);
      setCalendarState(prev => ({
        ...prev,
        isLoading: false,
        error: error.message
      }));
      throw error;
    }
  };

  const disconnectFromCalendar = async () => {
    try {
      setCalendarState(prev => ({ ...prev, isLoading: true, error: null }));
      
      await googleCalendarService.signOut();
      
      setCalendarState(prev => ({
        ...prev,
        isConnected: false,
        user: null,
        isLoading: false,
        syncEnabled: false
      }));

      // Clear sync preference
      setSyncPreference(false);
      
      console.log('✅ Disconnected from Google Calendar');
    } catch (error) {
      console.error('❌ Failed to disconnect from calendar:', error);
      setCalendarState(prev => ({
        ...prev,
        isLoading: false,
        error: error.message
      }));
    }
  };

  const syncTaskToCalendar = async (task, type = 'task') => {
    if (!calendarState.isConnected || !calendarState.syncEnabled) {
      throw new Error('Not connected to Google Calendar or sync disabled');
    }

    try {
      const eventData = googleCalendarService.parseTaskForCalendar(task, type);
      
      if (task.google_calendar_event_id) {
        // Update existing event
        const updatedEvent = await googleCalendarService.updateEvent(
          task.google_calendar_event_id, 
          eventData
        );
        return updatedEvent;
      } else {
        // Create new event
        const newEvent = await googleCalendarService.createEvent(eventData);
        
        // Store event ID in localStorage for tracking
        storeEventMapping(task.id || task.slug, newEvent.id, type);
        
        return newEvent;
      }
    } catch (error) {
      console.error(`❌ Failed to sync ${type} to calendar:`, error);
      throw error;
    }
  };

  const deleteFromCalendar = async (task, type = 'task') => {
    if (!calendarState.isConnected) {
      return; // Silently ignore if not connected
    }

    try {
      const eventId = task.google_calendar_event_id || getEventMapping(task.id || task.slug);
      
      if (eventId) {
        await googleCalendarService.deleteEvent(eventId);
        removeEventMapping(task.id || task.slug);
        console.log(`✅ Deleted ${type} from calendar`);
      }
    } catch (error) {
      console.error(`❌ Failed to delete ${type} from calendar:`, error);
      // Don't throw error, just log it
    }
  };

  const getCalendarEvents = async (startDate, endDate) => {
    if (!calendarState.isConnected) {
      return [];
    }

    try {
      const events = await googleCalendarService.getEvents(
        startDate?.toISOString(),
        endDate?.toISOString()
      );
      
      setCalendarState(prev => ({
        ...prev,
        lastSyncTime: new Date().toISOString()
      }));
      
      return events;
    } catch (error) {
      console.error('❌ Failed to get calendar events:', error);
      return [];
    }
  };

  const toggleSync = (enabled) => {
    setCalendarState(prev => ({ ...prev, syncEnabled: enabled }));
    setSyncPreference(enabled);
  };

  // Helper functions for localStorage
  const getSyncPreference = () => {
    return localStorage.getItem('calendar_sync_enabled') === 'true';
  };

  const setSyncPreference = (enabled) => {
    localStorage.setItem('calendar_sync_enabled', enabled.toString());
  };

  const storeEventMapping = (taskId, eventId, type) => {
    const mappings = JSON.parse(localStorage.getItem('calendar_event_mappings') || '{}');
    mappings[taskId] = { eventId, type, createdAt: new Date().toISOString() };
    localStorage.setItem('calendar_event_mappings', JSON.stringify(mappings));
  };

  const getEventMapping = (taskId) => {
    const mappings = JSON.parse(localStorage.getItem('calendar_event_mappings') || '{}');
    return mappings[taskId]?.eventId;
  };

  const removeEventMapping = (taskId) => {
    const mappings = JSON.parse(localStorage.getItem('calendar_event_mappings') || '{}');
    delete mappings[taskId];
    localStorage.setItem('calendar_event_mappings', JSON.stringify(mappings));
  };

  const clearError = () => {
    setCalendarState(prev => ({ ...prev, error: null }));
  };

  return (
    <CalendarContext.Provider value={{
      calendarState,
      connectToCalendar,
      disconnectFromCalendar,
      syncTaskToCalendar,
      deleteFromCalendar,
      getCalendarEvents,
      toggleSync,
      clearError,
      // Helper methods
      isGoogleUser: () => {
        // For development/testing: assume all logged-in users can use Google Calendar
        // This makes it easier to test the feature
        
        // Check if user is authenticated (has token)
        const token = localStorage.getItem('token');
        if (!token) {
          return false; // User not logged in at all
        }

        // Check backend profile first (if available)
        const authUser = calendarState.authUser;
        if (authUser) {
          // If provider is explicitly set to google, return true
          if (authUser.provider === 'google') {
            return true;
          }
          // If email is Gmail, assume Google user
          if (authUser.email?.toLowerCase().includes('@gmail.com')) {
            return true;
          }
        }

        // Check if already connected to Google Calendar
        if (calendarState.user && calendarState.user.email) {
          return true;
        }

        // For now, allow all authenticated users to try Google Calendar
        // This can be made more strict later if needed
        return true; // Allow all logged-in users to attempt Google Calendar connection
      }
    }}>
      {children}
    </CalendarContext.Provider>
  );
};

export const useCalendar = () => {
  const context = useContext(CalendarContext);
  if (!context) {
    throw new Error('useCalendar must be used within CalendarProvider');
  }
  return context;
};

export default CalendarContext;