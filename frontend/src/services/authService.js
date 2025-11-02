import axios from 'axios';

// Backend base URL
const API_URL = 'http://localhost:9091/auth';

export const authService = {
  login: async (username, password) => {
    try {
      const res = await axios.post(`${API_URL}/login`, { username, password });
      // Backend returns plain message, wrap it in user/token object
      if (res.status === 200) {
        // You can simulate token storage here or implement JWT in backend later
        const token = 'dummy-token'; 
        return { user: { username }, token, message: res.data };
      } else {
        return { user: null, token: null, message: res.data || 'Login failed' };
      }
    } catch (err) {
      console.error('Login error:', err);
      throw new Error('Network error: could not connect to backend.');
    }
  },

  signup: async ({ username, email, password }) => {
    try {
      const res = await axios.post(`${API_URL}/signup`, { username, email, password });
      if (res.status === 200) {
        const token = 'dummy-token'; 
        return { user: { username, email }, token, message: res.data };
      } else {
        return { user: null, token: null, message: res.data || 'Signup failed' };
      }
    } catch (err) {
      console.error('Signup error:', err);
      throw new Error('Network error: could not connect to backend.');
    }
  },

  verifyToken: async (token) => {
    // Since backend does not return a real token, just decode dummy
    if (token === 'dummy-token') {
      return { username: 'dummyUser' };
    } else {
      throw new Error('Invalid token');
    }
  },
};
