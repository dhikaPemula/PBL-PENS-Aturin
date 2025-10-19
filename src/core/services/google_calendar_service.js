/**
 * Google Calendar Frontend Service
 * Handles Google Calendar integration directly from frontend
 */

class GoogleCalendarService {
  constructor() {
    this.gapi = null;
    this.isInitialized = false;
    this.isSignedIn = false;
    this.currentUser = null;
  }

  /**
   * Initialize Google API
   */
  async initialize() {
    if (this.isInitialized) return;

    try {
      // Load Google API script
      await this.loadGoogleAPI();
      
      // Initialize gapi client
      await new Promise((resolve, reject) => {
        this.gapi.load('client:auth2', async () => {
          try {
            // Check if environment variables are set
            const apiKey = import.meta.env.VITE_GOOGLE_API_KEY;
            const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;
            
            if (!apiKey || !clientId) {
              throw new Error('Google API credentials not configured. Please set VITE_GOOGLE_API_KEY and VITE_GOOGLE_CLIENT_ID in your environment variables.');
            }

            await this.gapi.client.init({
              apiKey: apiKey,
              clientId: clientId,
              discoveryDocs: ['https://www.googleapis.com/discovery/v1/apis/calendar/v3/rest'],
              scope: 'https://www.googleapis.com/auth/calendar https://www.googleapis.com/auth/calendar.events'
            });

            // Get auth instance with null check
            const authInstance = this.gapi.auth2.getAuthInstance();
            if (!authInstance) {
              throw new Error('Failed to get Google Auth instance. Check your Google API configuration.');
            }

            // Listen for sign-in state changes
            authInstance.isSignedIn.listen((isSignedIn) => {
              this.isSignedIn = isSignedIn;
              if (isSignedIn) {
                this.currentUser = authInstance.currentUser.get();
              }
            });

            // Set initial sign-in state
            this.isSignedIn = authInstance.isSignedIn.get();
            if (this.isSignedIn) {
              this.currentUser = authInstance.currentUser.get();
            }
            
            resolve();
          } catch (error) {
            reject(error);
          }
        });
      });

      this.isInitialized = true;
      console.log('✅ Google Calendar API initialized');
    } catch (error) {
      console.error('❌ Failed to initialize Google Calendar API:', error);
      throw error;
    }
  }

  /**
   * Load Google API script dynamically
   */
  loadGoogleAPI() {
    return new Promise((resolve, reject) => {
      if (window.gapi) {
        this.gapi = window.gapi;
        resolve();
        return;
      }

      const script = document.createElement('script');
      script.src = 'https://apis.google.com/js/api.js';
      script.onload = () => {
        this.gapi = window.gapi;
        resolve();
      };
      script.onerror = reject;
      document.head.appendChild(script);
    });
  }

  /**
   * Sign in to Google Calendar
   */
  async signIn() {
    if (!this.isInitialized) {
      await this.initialize();
    }

    try {
      const authInstance = this.gapi.auth2.getAuthInstance();
      if (!authInstance) {
        throw new Error('Google Auth not available. Please check your API configuration.');
      }
      
      const user = await authInstance.signIn();
      
      this.isSignedIn = true;
      this.currentUser = user;
      
      console.log('✅ Signed in to Google Calendar');
      return user;
    } catch (error) {
      console.error('❌ Failed to sign in to Google Calendar:', error);
      throw error;
    }
  }

  /**
   * Sign out from Google Calendar
   */
  async signOut() {
    if (!this.isInitialized) return;

    try {
      const authInstance = this.gapi.auth2.getAuthInstance();
      if (!authInstance) {
        console.warn('⚠️ Google Auth not available for sign out');
        return;
      }
      
      await authInstance.signOut();
      
      this.isSignedIn = false;
      this.currentUser = null;
      
      console.log('✅ Signed out from Google Calendar');
    } catch (error) {
      console.error('❌ Failed to sign out from Google Calendar:', error);
      throw error;
    }
  }

  /**
   * Check if user is signed in
   */
  getSignInStatus() {
    if (!this.isInitialized || !this.gapi) {
      return {
        isSignedIn: false,
        user: null
      };
    }

    try {
      const authInstance = this.gapi.auth2.getAuthInstance();
      if (!authInstance) {
        return {
          isSignedIn: false,
          user: null
        };
      }

      return {
        isSignedIn: this.isSignedIn,
        user: this.currentUser ? {
          name: this.currentUser.getBasicProfile().getName(),
          email: this.currentUser.getBasicProfile().getEmail(),
          imageUrl: this.currentUser.getBasicProfile().getImageUrl()
        } : null
      };
    } catch (error) {
      console.error('❌ Error getting sign-in status:', error);
      return {
        isSignedIn: false,
        user: null
      };
    }
  }

  /**
   * Create event in Google Calendar
   */
  async createEvent(eventData) {
    if (!this.isSignedIn) {
      throw new Error('Not signed in to Google Calendar');
    }

    try {
      const event = {
        'summary': eventData.title,
        'description': eventData.description || '',
        'start': {
          'dateTime': eventData.startDateTime,
          'timeZone': 'Asia/Jakarta'
        },
        'end': {
          'dateTime': eventData.endDateTime,
          'timeZone': 'Asia/Jakarta'
        },
        'colorId': this.getCategoryColorId(eventData.category)
      };

      const response = await this.gapi.client.calendar.events.insert({
        'calendarId': 'primary',
        'resource': event
      });

      console.log('✅ Event created in Google Calendar:', response.result);
      return response.result;
    } catch (error) {
      console.error('❌ Failed to create event in Google Calendar:', error);
      throw error;
    }
  }

  /**
   * Update event in Google Calendar
   */
  async updateEvent(eventId, eventData) {
    if (!this.isSignedIn) {
      throw new Error('Not signed in to Google Calendar');
    }

    try {
      const event = {
        'summary': eventData.title,
        'description': eventData.description || '',
        'start': {
          'dateTime': eventData.startDateTime,
          'timeZone': 'Asia/Jakarta'
        },
        'end': {
          'dateTime': eventData.endDateTime,
          'timeZone': 'Asia/Jakarta'
        },
        'colorId': this.getCategoryColorId(eventData.category)
      };

      const response = await this.gapi.client.calendar.events.update({
        'calendarId': 'primary',
        'eventId': eventId,
        'resource': event
      });

      console.log('✅ Event updated in Google Calendar:', response.result);
      return response.result;
    } catch (error) {
      console.error('❌ Failed to update event in Google Calendar:', error);
      throw error;
    }
  }

  /**
   * Delete event from Google Calendar
   */
  async deleteEvent(eventId) {
    if (!this.isSignedIn) {
      throw new Error('Not signed in to Google Calendar');
    }

    try {
      await this.gapi.client.calendar.events.delete({
        'calendarId': 'primary',
        'eventId': eventId
      });

      console.log('✅ Event deleted from Google Calendar');
    } catch (error) {
      console.error('❌ Failed to delete event from Google Calendar:', error);
      throw error;
    }
  }

  /**
   * Get events from Google Calendar
   */
  async getEvents(timeMin, timeMax) {
    if (!this.isSignedIn) {
      throw new Error('Not signed in to Google Calendar');
    }

    try {
      const response = await this.gapi.client.calendar.events.list({
        'calendarId': 'primary',
        'timeMin': timeMin || new Date().toISOString(),
        'timeMax': timeMax || new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(), // 30 days
        'singleEvents': true,
        'orderBy': 'startTime'
      });

      return response.result.items || [];
    } catch (error) {
      console.error('❌ Failed to get events from Google Calendar:', error);
      throw error;
    }
  }

  /**
   * Get color ID for category
   */
  getCategoryColorId(category) {
    const colorMap = {
      'akademik': '9', // Blue
      'pekerjaan': '11', // Red
      'pribadi': '2', // Green
      'olahraga': '4', // Orange
      'hiburan': '5', // Yellow
      'sosial': '6', // Orange
      'spiritual': '8', // Gray
      'istirahat': '3' // Purple
    };

    return colorMap[category?.toLowerCase()] || '1'; // Default blue
  }

  /**
   * Parse task/activity data for calendar event
   */
  parseTaskForCalendar(task, type = 'task') {
    let startDateTime, endDateTime;

    if (type === 'task') {
      startDateTime = new Date(task.task_deadline || task.deadline);
      // For tasks, assume 1 hour duration if no estimated duration
      const duration = this.parseDuration(task.estimated_task_duration) || 60;
      endDateTime = new Date(startDateTime.getTime() + duration * 60 * 1000);
    } else {
      // For activities
      startDateTime = new Date(`${task.activity_date || task.tanggal}T${task.waktuMulai || task.activity_start_time || '09:00'}`);
      endDateTime = new Date(`${task.activity_date || task.tanggal}T${task.waktuSelesai || task.activity_end_time || '10:00'}`);
    }

    return {
      title: task.task_title || task.activity_title || task.judul || task.title,
      description: task.task_description || task.activity_description || task.deskripsi || task.description,
      startDateTime: startDateTime.toISOString(),
      endDateTime: endDateTime.toISOString(),
      category: task.task_category || task.activity_category || task.kategori || task.category
    };
  }

  /**
   * Parse duration string to minutes
   */
  parseDuration(durationString) {
    if (!durationString) return null;

    // Handle HH:MM format
    if (durationString.includes(':')) {
      const [hours, minutes] = durationString.split(':').map(Number);
      return (hours * 60) + minutes;
    }

    // Handle number (assume minutes)
    const num = parseInt(durationString);
    return isNaN(num) ? null : num;
  }
}

// Create singleton instance
const googleCalendarService = new GoogleCalendarService();

export default googleCalendarService;