import axiosInstance from './authInstance';

export const getStudents = async () => (await axiosInstance.get('/students')).data;
export const getStudentById = async (id) => (await axiosInstance.get(`/students/${id}`)).data;
export const createStudent = async (data) => (await axiosInstance.post('/students', data)).data;
export const updateStudent = async (id, data) => (await axiosInstance.put(`/students/${id}`, data)).data;
export const deleteStudent = async (id) => (await axiosInstance.delete(`/students/${id}`)).data;