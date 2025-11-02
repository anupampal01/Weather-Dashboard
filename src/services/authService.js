// src/services/authService.js

/**
 * Google Auth Service
 * -------------------
 * Handles login/logout using Google Identity Services.
 * Falls back to a mock login if Google SDK is not configured.
 */

const CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID; // from .env

const authService = {
  /**
   * Login with Google (or demo fallback)
   */
  async loginWithGoogle() {
    try {
      // ✅ Check if Google SDK is available
      if (window.google && CLIENT_ID) {
        const tokenClient = window.google.accounts.oauth2.initTokenClient({
          client_id: CLIENT_ID,
          scope: 'profile email',
          callback: (tokenResponse) => tokenResponse,
        });

        return new Promise((resolve, reject) => {
          tokenClient.callback = async (resp) => {
            if (resp && resp.access_token) {
              const profile = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
                headers: { Authorization: `Bearer ${resp.access_token}` },
              }).then((r) => r.json());

              const user = {
                name: profile.name,
                email: profile.email,
                picture: profile.picture,
                token: resp.access_token,
              };

              localStorage.setItem('user', JSON.stringify(user));
              resolve(user);
            } else reject('No access token');
          };

          tokenClient.requestAccessToken();
        });
      }

      // ⚙️ Fallback mock login (if SDK not present)
      return new Promise((resolve) =>
        setTimeout(() => {
          const demoUser = {
            name: 'Anupam (Demo User)',
            email: 'demo@weatherapp.com',
          };
          localStorage.setItem('user', JSON.stringify(demoUser));
          resolve(demoUser);
        }, 600)
      );
    } catch (err) {
      console.error('Google Login Error:', err);
      return { name: 'Demo User', email: 'demo@example.com' };
    }
  },

  /**
   * Logout and clear user session
   */
  async logout() {
    localStorage.removeItem('user');
    if (window.google && window.google.accounts && window.google.accounts.id) {
      try {
        window.google.accounts.id.disableAutoSelect();
      } catch (err) {
        console.warn('Google logout skipped:', err);
      }
    }
  },

  /**
   * Get the currently logged-in user
   */
  getCurrentUser() {
    try {
      return JSON.parse(localStorage.getItem('user')) || null;
    } catch {
      return null;
    }
  },
};

export default authService;
