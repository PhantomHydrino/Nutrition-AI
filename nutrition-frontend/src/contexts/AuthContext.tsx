import React, { createContext, useContext, useEffect, useState } from 'react';
import { login as loginApi } from '../api/auth';
import api, { setAuthToken } from '../api';
import { useNavigate } from 'react-router-dom';
import { getHealthProfile } from '../api/health';
import GtaLoading from '../components/GtaLoading';
import type { AuthContextType } from '../types/types';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [token, setToken] = useState<string | null>(localStorage.getItem('token'));
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');



  const navigate = useNavigate();

  useEffect(() => {
    const initAuth = async () => {
      const storedToken = localStorage.getItem('token');

      if (!storedToken) {
        setLoading(false);
        return;
      }

      try {
        setAuthToken(storedToken);

        await api.get('/auth/me');

        setToken(storedToken);
      } catch {
        localStorage.removeItem('token');
        setAuthToken(undefined);
        setToken(null);
      } finally {
        setLoading(false);
      }
    };

    initAuth();
  }, []);

  const login = async (email: string, password: string) => {
    try {
      const t = await loginApi(email, password);

      if (!t) {
        setErrorMessage('Authentication token was not received.');
        return;
      }

      localStorage.setItem('token', t);
      setAuthToken(t);
      setToken(t);

      try {
        await getHealthProfile();
        navigate('/dashboard');
      } catch (error: any) {
        if (error?.response?.status === 404) {
          navigate('/health-profile');
        } else {
          setErrorMessage(
            error?.response?.data?.message ||
            error?.response?.data?.error ||
            error?.message ||
            'Something went wrong.'
          );
        }
      }
    } catch (error: any) {
      setErrorMessage(
        error?.response?.data?.message ||
        error?.response?.data?.error ||
        error?.message ||
        'Invalid email or password.'
      );
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    setAuthToken(undefined);
    setToken(null);

    navigate('/login');
  };

  const clearError = () => {
    setErrorMessage('');
  };

  if (loading == true) {
    return <GtaLoading show text="BOOTING NUTRITION OS" />;
  }
  return (
    <AuthContext.Provider value={{ token, login, logout, loading, errorMessage, clearError }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const c = useContext(AuthContext);
  if (!c) throw new Error('useAuth must be used within AuthProvider');
  return c;
};