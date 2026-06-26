import axios from "axios";

const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL || "http://localhost:5000/api",
});

export const problemsAPI = {
  getAll: (params) => API.get("/problems", { params }),
  getById: (id) => API.get(`/problems/${id}`),
  getStats: () => API.get("/problems/stats"),
  seed: () => API.post("/problems/seed"),
  saveProgress: (data) => API.post("/problems/progress", data),
  getUserProgress: (userId) => API.get(`/problems/progress/${userId}`),
  toggleBookmark: (data) => API.post("/problems/bookmarks/toggle", data),
  getUserBookmarks: (userId) => API.get(`/problems/bookmarks/${userId}`),
};

export default API;
