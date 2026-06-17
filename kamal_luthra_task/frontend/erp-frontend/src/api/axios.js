import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api"
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// ==========================================
//            FRONTEND API ENDPOINTS
// ==========================================

// --- Products / Inventory ---
export const fetchProducts = () => API.get("/products");

// --- Sales Endpoints ---
export const fetchSales = () => API.get("/sales");
export const fetchSaleById = (id) => API.get(`/sales/${id}`);
export const createSale = (saleData) => API.post("/sales", saleData);
export const deleteSale = (id) => API.delete(`/sales/${id}`);

// --- Cash Book Endpoints (FIXED TO MATCH BACKEND) ---
export const fetchCashEntries = () => API.get("/cashbook"); // 👈 Changed from /cash to /cashbook
export const fetchCashEntryById = (id) => API.get(`/cashbook/${id}`);
export const createCashEntry = (entryData) => API.post("/cashbook", entryData);
export const updateCashEntry = (id, entryData) => API.put(`/cashbook/${id}`, entryData);
export const deleteCashEntry = (id) => API.delete(`/cashbook/${id}`);

// --- Bank Book Endpoints (FIXED TO MATCH BACKEND) ---
export const fetchBankEntries = () => API.get("/bankbook"); // 👈 Changed from /bank to /bankbook
export const fetchBankEntryById = (id) => API.get(`/bankbook/${id}`);
export const createBankEntry = (entryData) => API.post("/bankbook", entryData);
export const updateBankEntry = (id, entryData) => API.put(`/bankbook/${id}`, entryData);
export const deleteBankEntry = (id) => API.delete(`/bankbook/${id}`);

export default API;