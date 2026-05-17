import api from './api';
import { User } from '../types';

export const login = async (email: string, password: string): Promise<User> => {
  const res = await api.post('/api/auth/login', { email, password });
  const userData = res.data.data;
  localStorage.setItem('token', userData.token);
  api.defaults.headers.common['Authorization'] = `Bearer ${userData.token}`;
  return {
    _id: userData._id,
    name: userData.name,
    email: userData.email,
    role: userData.role,
  };
};

export const register = async (
  name: string,
  email: string,
  password: string,
  role: string
): Promise<User> => {
  const res = await api.post('/api/auth/register', { name, email, password, role });
  const userData = res.data.data;
  localStorage.setItem('token', userData.token);
  api.defaults.headers.common['Authorization'] = `Bearer ${userData.token}`;
  return {
    _id: userData._id,
    name: userData.name,
    email: userData.email,
    role: userData.role,
  };
};

export const logout = () => {
  localStorage.removeItem('token');
  delete api.defaults.headers.common['Authorization'];
};