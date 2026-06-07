import axios from "axios";

const api = axios.create({
  baseURL: "/api/v1",
  headers: { "Content-Type": "application/json" },
  timeout: 15000,
});

/* ── Request / Response interceptors ─────────────────────────────────────── */
api.interceptors.response.use(
  (res) => res,
  (err) => {
    // Normalise network errors
    if (!err.response) {
      err.message = "Unable to reach the server. Please check your connection.";
    }
    return Promise.reject(err);
  },
);

/* ── Member endpoints ────────────────────────────────────────────────────── */

export const registerMember = (data) => api.post("/members", data);
export const getMembers = (params = {}) => api.get("/members", { params });
export const getMemberById = (id) => api.get(`/members/${id}`);
export const updateMember = (id, data) => api.put(`/members/${id}`, data);
export const deleteMember = (id) => api.delete(`/members/${id}`);

export default api;
