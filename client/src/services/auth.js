import axios from 'axios';

const API_URL = 'http://localhost:5000/api/auth';

export const requestOTP = async (telegramId) => {
  const response = await axios.post(`${API_URL}/request-otp`, { telegramId });
  return response.data;
};

export const verifyOTP = async (telegramId, otp) => {
  const response = await axios.post(`${API_URL}/verify-otp`, { telegramId, otp });
  if (response.data.user) {
    localStorage.setItem('user', JSON.stringify(response.data.user));
  }
  return response.data;
};

export const logout = () => {
  localStorage.removeItem('user');
};

export const getCurrentUser = () => {
  const userStr = localStorage.getItem('user');
  if (userStr) {
    try {
      return JSON.parse(userStr);
    } catch (e) {
      return null;
    }
  }
  return null;
};
