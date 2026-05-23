import axios from "axios";

const API = axios.create({
  baseURL: "https://agro-backend-1-rwtz.onrender.com",
  withCredentials: true,
});

// Auth
export const login = (data) => API.post("/login", data);
export const signup = (data) => API.post("/signup", data);
export const logout = () => API.get("/logout");
export const getSession = () => API.get("/session");
export const sendOTP = (data) => API.post("/sendOTP", data);
export const verifyOTP = (data) => API.post("/verifyOTP", data);
export const changePassword = (data) => API.post("/changePassword", data);

// Products (Seeds, Fertilizers, Pesticides etc)
export const getCategories = () => API.get("/categories");
export const getServices = (params) => API.get("/services", { params });
export const getServiceDetails = (id) => API.get(`/services/${id}`);
export const getFeedbacks = () => API.get("/feedbacks");

// User
export const getProfile = () => API.get("/user/profile");
export const updateProfile = (data) => API.post("/user/updateProfile", data);
export const bookService = (data) => API.post("/user/bookService", data);
export const myBookings = () => API.get("/user/myBookings");
export const cancelBooking = (data) => API.post("/user/cancelBooking", data);
export const rescheduleBooking = (data) => API.post("/user/rescheduleBooking", data);
export const genOrderId = (data) => API.post("/user/genOrderId", data);
export const verifyPayment = (data) => API.post("/user/verifyPayment", data);
export const addFeedback = (data) => API.post("/user/addFeedback", data);
export const downloadInvoice = (id) => API.get(`/downloadInvoice/${id}`, { responseType: "blob" });

// Agro
export const getWeather = (params) => API.get("/agro/weather", { params });
export const getMarketPrices = () => API.get("/agro/market-prices");
export const getCropGuide = (crop) => API.get(`/agro/crop-guide/${crop}`);
export const getGovSchemes = () => API.get("/agro/gov-schemes");
export const detectDisease = (formData) => API.post("/agro/detect-disease", formData, { headers: { "Content-Type": "multipart/form-data" } });

// Admin
export const getDashboardStats = () => API.get("/admin/dashboardStats");
export const getAdminUsers = () => API.get("/admin/users");
export const updateUserStatus = (data) => API.post("/admin/updateUserStatus", data);
export const getAdminCategories = () => API.get("/admin/categories");
export const addCategory = (data) => API.post("/admin/addCategory", data, { headers: { "Content-Type": "multipart/form-data" } });
export const updateCategory = (data) => API.post("/admin/updateCategory", data, { headers: { "Content-Type": "multipart/form-data" } });
export const deleteCategory = (id) => API.get(`/admin/deleteCategory/${id}`);
export const getAdminServices = () => API.get("/admin/services");
export const addService = (data) => API.post("/admin/addService", data, { headers: { "Content-Type": "multipart/form-data" } });
export const updateService = (data) => API.post("/admin/updateService", data, { headers: { "Content-Type": "multipart/form-data" } });
export const deleteService = (id) => API.get(`/admin/deleteService/${id}`);
export const getAdminBookings = () => API.get("/admin/bookings");
export const updateBooking = (data) => API.post("/admin/updateBooking", data);
export const getAdminPayments = () => API.get("/admin/payments");
export const getAdminFeedbacks = () => API.get("/admin/feedbacks");
export const deleteFeedback = (id) => API.delete(`/admin/deleteFeedback/${id}`);
export const updateMarketPrice = (data) => API.post("/admin/updateMarketPrice", data);
