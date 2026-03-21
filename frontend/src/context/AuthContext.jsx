import { createContext, useState, useEffect } from 'react';
import client from '../api/client';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initializeAuth = async () => {
      const userInfoStr = sessionStorage.getItem('userInfo');
      if (userInfoStr) {
        try {
          const cachedUser = JSON.parse(userInfoStr);
          setUser(cachedUser);
          
          // Fetch the freshest structured user schema directly from MongoDB
          const { data } = await client.get('/auth/profile');
          const freshUser = { ...data, token: cachedUser.token };
          
          setUser(freshUser);
          sessionStorage.setItem('userInfo', JSON.stringify(freshUser));
        } catch (err) {
          sessionStorage.removeItem('userInfo');
          setUser(null);
        }
      }
      setLoading(false);
    };
    
    initializeAuth();
  }, []);

  const login = async (email, password) => {
    const { data } = await client.post('/auth/login', { email, password });
    sessionStorage.setItem('userInfo', JSON.stringify(data));
    setUser(data);
  };

  const register = async (name, email, password, education, institution) => {
    await client.post('/auth/register', { name, email, password, education, institution });
  };

  const logout = () => {
    sessionStorage.removeItem('userInfo');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};
