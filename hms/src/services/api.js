import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' },
});

// Clerk token interceptor
api.interceptors.request.use(async (config) => {
  try {
    const token = await window.Clerk?.session?.getToken();
    if (token) config.headers.Authorization = `Bearer ${token}`;
  } catch (e) {}
  return config;
});

// Auth
export const syncUser = () => api.post('/auth/sync');
export const getMe = () => api.get('/auth/me');

// Doctors (public)
export const getDoctors = (params) => api.get('/patient/doctors', { params });
export const getDoctorById = (id) => api.get(`/patient/doctors/${id}`);

// Patient
export const bookAppointment = (data) => api.post('/patient/book-appointment', data);
export const getMyAppointments = (params) => api.get('/patient/appointments', { params });
export const cancelAppointment = (id) => api.patch(`/patient/appointment/${id}/cancel`);
export const getMyPrescriptions = () => api.get('/patient/prescriptions');
export const uploadReport = (formData) => api.post('/patient/upload-report', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
export const getMyReports = () => api.get('/patient/reports');
export const updatePatientProfile = (data) => api.patch('/patient/profile', data);

// Doctor
export const getDoctorDashboard = () => api.get('/doctor/dashboard');
export const getDoctorAppointments = (params) => api.get('/doctor/appointments', { params });
export const updateAppointment = (id, data) => api.patch(`/doctor/appointment/${id}`, data);
export const addPrescription = (data) => api.post('/doctor/prescription', data);
export const updateDoctorProfile = (formData) => api.patch('/doctor/profile', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
export const updateAvailability = (data) => api.patch('/doctor/availability', data);

// Admin
export const getAdminDashboard = () => api.get('/admin/dashboard');
export const addDoctor = (formData) => api.post('/admin/add-doctor', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
export const deleteDoctor = (id) => api.delete(`/admin/doctor/${id}`);
export const getAllAppointments = (params) => api.get('/admin/appointments', { params });
export const getAllUsers = (params) => api.get('/admin/users', { params });
export const approveDoctor = (data) => api.patch('/admin/approve-doctor', data);
export const toggleUserStatus = (id) => api.patch(`/admin/user/${id}/status`);

// Payment
export const createCheckoutSession = (data) => api.post('/payment/create-checkout-session', data);
export const getPaymentStatus = (id) => api.get(`/payment/status/${id}`);

export default api;
