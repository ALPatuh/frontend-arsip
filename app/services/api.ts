// API service for backend requests

const API_BASE_URL = 'http://localhost:3000/api';

interface ApiError {
  message: string;
  status?: number;
}

class ApiService {
  private token: string | null = null;

  setToken(token: string | null) {
    this.token = token;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${API_BASE_URL}${endpoint}`;
    
    const config: RequestInit = {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    };

    if (this.token) {
      config.headers = {
        ...config.headers,
        'Authorization': `Bearer ${this.token}`,
      };
    }

    try {
      const response = await fetch(url, config);
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || errorData.message || `HTTP error! status: ${response.status}`);
      }
      
      return await response.json();
    } catch (error: any) {
      throw new Error(error.message || 'An error occurred');
    }
  }

  // Auth endpoints
  async login(email: string, password: string) {
    return this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  }

  async register(name: string, email: string, password: string) {
    return this.request('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ name, email, password }),
    });
  }

  async logout() {
    return this.request('/auth/logout', {
      method: 'POST',
    });
  }

  async getCurrentUser() {
    return this.request('/auth/user');
  }

  // Archive endpoints
  async getArchives(params?: Record<string, string>) {
    const searchParams = new URLSearchParams(params);
    const queryString = searchParams.toString() ? `?${searchParams.toString()}` : '';
    return this.request(`/archives${queryString}`);
  }

  async getArchive(id: string) {
    return this.request(`/archives/${id}`);
  }

  async createArchive(data: any) {
    return this.request('/archives', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async updateArchive(id: string, data: any) {
    return this.request(`/archives/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async deleteArchive(id: string) {
    return this.request(`/archives/${id}`, {
      method: 'DELETE',
    });
  }

  async searchArchives(query: string) {
    return this.request(`/archives/search?q=${encodeURIComponent(query)}`);
  }

  // User endpoints
  async getProfile() {
    return this.request('/users/profile');
  }

  async updateProfile(data: any) {
    return this.request('/users/profile', {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  // Admin endpoints
  async getAllArchives() {
    return this.request('/admin/archives');
  }

  async getAllUsers() {
    return this.request('/admin/users');
  }

  async updateUserRole(userId: string, role: string) {
    return this.request(`/admin/users/${userId}`, {
      method: 'PUT',
      body: JSON.stringify({ role }),
    });
  }
}

export const apiService = new ApiService();