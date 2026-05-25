import axios from "axios";
import { Lead, Product, Project, LeadStatus } from "@/types/admin";

export const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4491";

const apiClient = axios.create({
  baseURL: `${API_URL}/api`,
  headers: {
    "Content-Type": "application/json",
  },
});

// Interceptor to add JWT token
apiClient.interceptors.request.use((config) => {
  const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Helper to fix image URLs returned by backend
export const getImageUrl = (url?: string) => {
  if (!url) return "";
  if (url.startsWith("http")) return url;
  return `${API_URL}${url}`;
};

export const api = {
  // Auth
  login: async (credentials: any) => {
    const res = await apiClient.post("/auth/login", credentials);
    return res.data;
  },

  // Leads
  getLeads: async () => {
    const res = await apiClient.get<{ data: Lead[] }>("/leads");
    return res.data.data;
  },
  createLead: async (data: { customerName: string; phoneNumber: string }) => {
    const res = await apiClient.post<{ data: Lead }>("/leads", data);
    return res.data.data;
  },
  updateLeadStatus: async (id: string, status: LeadStatus) => {
    const res = await apiClient.put<{ data: Lead }>(`/leads/${id}/status?status=${status}`);
    return res.data.data;
  },
  deleteLead: async (id: string) => {
    await apiClient.delete(`/leads/${id}`);
  },

  // Products
  getProducts: async () => {
    const res = await apiClient.get<{ data: Product[] }>("/products");
    return res.data.data;
  },
  createProduct: async (formData: FormData) => {
    const res = await apiClient.post<{ data: Product }>("/products", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return res.data.data;
  },
  deleteProduct: async (id: string) => {
    await apiClient.delete(`/products/${id}`);
  },

  // Projects
  getProjects: async () => {
    const res = await apiClient.get<{ data: Project[] }>("/projects");
    return res.data.data;
  },
  createProject: async (formData: FormData) => {
    const res = await apiClient.post<{ data: Project }>("/projects", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return res.data.data;
  },
  deleteProject: async (id: string) => {
    await apiClient.delete(`/projects/${id}`);
  },
};
