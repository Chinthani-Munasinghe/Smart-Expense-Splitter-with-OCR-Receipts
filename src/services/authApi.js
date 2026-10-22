/**
 * SmartSplit Frontend Authentication API Service
 * Connects React UI to the Express + PostgreSQL Backend
 */

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const TOKEN_KEY = 'smartsplit_auth_token';

// In-memory token fallback
let memoryToken = null;

export const authStorage = {
  getToken: () => {
    try {
      return sessionStorage.getItem(TOKEN_KEY) || memoryToken;
    } catch {
      return memoryToken;
    }
  },
  setToken: (token) => {
    memoryToken = token;
    try {
      if (token) {
        sessionStorage.setItem(TOKEN_KEY, token);
      } else {
        sessionStorage.removeItem(TOKEN_KEY);
      }
    } catch {
      // Ignore storage errors in restricted iframe/private mode
    }
  },
  clearToken: () => {
    memoryToken = null;
    try {
      sessionStorage.removeItem(TOKEN_KEY);
    } catch {
      // Ignore
    }
  }
};

/**
 * Standard HTTP request wrapper with JSON headers, Authorization, and credentials
 */
async function request(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint}`;
  const token = authStorage.getToken();

  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {})
  };

  const config = {
    ...options,
    headers,
    credentials: 'include' // Allow cookies cross-origin
  };

  try {
    const response = await fetch(url, config);
    const data = await response.json().catch(() => null);

    if (!response.ok) {
      const error = new Error(data?.message || `HTTP error ${response.status}`);
      error.status = response.status;
      error.errors = data?.errors || [];
      throw error;
    }

    return data;
  } catch (err) {
    // If backend is completely offline (NetworkError)
    if (err.name === 'TypeError' && err.message.includes('fetch')) {
      const netError = new Error('Cannot connect to backend server. Please verify backend is running on port 5000.');
      netError.isNetworkError = true;
      throw netError;
    }
    throw err;
  }
}

export const authApi = {
  /**
   * Check backend health and database connectivity
   */
  async checkHealth() {
    return request('/health', { method: 'GET' });
  },

  /**
   * Register a new user
   * @param {Object} credentials - { name, email, password }
   */
  async register({ name, email, password }) {
    const response = await request('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ name, email, password })
    });

    if (response?.data?.token) {
      authStorage.setToken(response.data.token);
    }
    return response.data;
  },

  /**
   * Log in an existing user
   * @param {Object} credentials - { email, password }
   */
  async login({ email, password }) {
    const response = await request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password })
    });

    if (response?.data?.token) {
      authStorage.setToken(response.data.token);
    }
    return response.data;
  },

  /**
   * Retrieve current authenticated user profile
   */
  async getMe() {
    const response = await request('/auth/me', { method: 'GET' });
    return response.data;
  },

  /**
   * Log out user and clear token
   */
  async logout() {
    try {
      await request('/auth/logout', { method: 'POST' });
    } finally {
      authStorage.clearToken();
    }
  },

  /**
   * Update authenticated user profile fields
   * @param {Object} updates - { name, avatar_url }
   */
  async updateProfile(updates) {
    const response = await request('/users/me', {
      method: 'PATCH',
      body: JSON.stringify(updates)
    });
    return response.data;
  },

  /**
   * Change authenticated user password
   * @param {Object} passwords - { currentPassword, newPassword }
   */
  async changePassword({ currentPassword, newPassword }) {
    const response = await request('/auth/change-password', {
      method: 'PATCH',
      body: JSON.stringify({ currentPassword, newPassword })
    });
    return response.data;
  }
};

export default authApi;
