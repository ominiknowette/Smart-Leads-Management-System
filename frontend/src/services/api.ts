import axios from 'axios';

const api = axios.create({
  baseURL: 'https://smart-leads-api-q12s.onrender.com/',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Attach token if it exists (for page reloads)
const token = localStorage.getItem('token');
if (token) {
  api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
}

// Redirect to login on 401
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401 && window.location.pathname !== '/login') {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);

export default api;