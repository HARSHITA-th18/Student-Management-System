import axiosInstance from './authInstance';

export const getCourses = async () => (await axiosInstance.get('/courses')).data;
export const getCourseById = async (id) => (await axiosInstance.get(`/courses/${id}`)).data;
export const createCourse = async (data) => (await axiosInstance.post('/courses', data)).data;
export const updateCourse = async (id, data) => (await axiosInstance.put(`/courses/${id}`, data)).data;
export const deleteCourse = async (id) => (await axiosInstance.delete(`/courses/${id}`)).data;