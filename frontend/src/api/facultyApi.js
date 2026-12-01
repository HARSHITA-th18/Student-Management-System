import axiosInstance from './authInstance';

export const getFaculty = async () => (await axiosInstance.get('/faculty')).data;
export const getFacultyById = async (id) => (await axiosInstance.get(`/faculty/${id}`)).data;
export const createFaculty = async (data) => (await axiosInstance.post('/faculty', data)).data;
export const updateFaculty = async (id, data) => (await axiosInstance.put(`/faculty/${id}`, data)).data;
export const deleteFaculty = async (id) => (await axiosInstance.delete(`/faculty/${id}`)).data;