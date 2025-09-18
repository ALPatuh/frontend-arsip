// Authentication context

import React, { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import type { User, AuthState } from '~/types';
import { apiService } from '~/services/api';

interface AuthContextType extends AuthState {
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  register: (name: string, email: string, password: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Check if user is authenticated on app load
  useEffect(() => {
    const checkAuthStatus = async () => {
      try {
        // Check if there's a stored token
        const token = localStorage.getItem('authToken');
        if (token) {
          apiService.setToken(token);
          const userData = await apiService.getCurrentUser() as User;
          setUser(userData);
          setIsAuthenticated(true);
        }
      } catch (err: any) {
        // If token is invalid, clear it
        localStorage.removeItem('authToken');
        apiService.setToken(null);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    checkAuthStatus();
  }, []);

  const login = async (email: string, password: string) => {
    setLoading(true);
    setError(null);
    
    try {
      const data = await apiService.login(email, password) as { user: User; session: any };
      
      // Store token
      localStorage.setItem('authToken', data.session.access_token);
      apiService.setToken(data.session.access_token);
      
      setUser(data.user);
      setIsAuthenticated(true);
    } catch (err: any) {
      const errorMessage = err?.message || 'Invalid email or password';
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    try {
      await apiService.logout();
    } catch (err: any) {
      console.error('Logout error:', err);
    } finally {
      // Clear local state regardless of API result
      localStorage.removeItem('authToken');
      apiService.setToken(null);
      setUser(null);
      setIsAuthenticated(false);
    }
  };

  const register = async (name: string, email: string, password: string) => {
    setLoading(true);
    setError(null);
    
    try {
      await apiService.register(name, email, password);
      
      // Auto-login after registration
      await login(email, password);
    } catch (err: any) {
      const errorMessage = err?.message || 'Registration failed';
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const value = {
    user,
    isAuthenticated,
    loading,
    error,
    login,
    logout,
    register
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}