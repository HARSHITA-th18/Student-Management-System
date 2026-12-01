
import axiosInstance from './authInstance';

// 1. Student Registration
export const registerStudent = async (userData) => {
    const response = await axiosInstance.post('/auth/register', userData);
    return response.data;
};

// 2. Student Login
export const loginStudent = async (credentials) => {
    const response = await axiosInstance.post('/auth/login', credentials);
    return response.data;
};

// 3. Get Current User Profile
export const getMyProfile = async () => {
    const response = await axiosInstance.get('/auth/me');
    return response.data;
};

// 4. Update Current User Profile
export const updateMyProfile = async (updatedData) => {
    const response = await axiosInstance.put('/auth/me', updatedData);
    return response.data;
};

// 5. Change Password
export const changePassword = async (passwordData) => {
    const response = await axiosInstance.put('/auth/change-password', passwordData);
    return response.data;
};
