import { create } from "zustand";
import { Lead, Product, Project, LeadStatus } from "../types/admin";
import { api } from "../services/api";

interface AdminState {
  leads: Lead[];
  products: Product[];
  projects: Project[];
  loading: boolean;
  
  // Data Fetching
  fetchLeads: () => Promise<void>;
  fetchProducts: () => Promise<void>;
  fetchProjects: () => Promise<void>;
  fetchAll: () => Promise<void>;

  // Leads
  updateLeadStatus: (id: string, status: LeadStatus) => Promise<void>;
  deleteLead: (id: string) => Promise<void>;
  
  // Products
  addProduct: (formData: FormData) => Promise<void>;
  deleteProduct: (id: string) => Promise<void>;
  
  // Projects
  addProject: (formData: FormData) => Promise<void>;
  deleteProject: (id: string) => Promise<void>;
}

export const useAdminStore = create<AdminState>((set, get) => ({
  leads: [],
  products: [],
  projects: [],
  loading: false,

  fetchLeads: async () => {
    try {
      const data = await api.getLeads();
      set({ leads: data });
    } catch (error) {
      console.error("Error fetching leads", error);
    }
  },

  fetchProducts: async () => {
    try {
      const data = await api.getProducts();
      set({ products: data });
    } catch (error) {
      console.error("Error fetching products", error);
    }
  },

  fetchProjects: async () => {
    try {
      const data = await api.getProjects();
      set({ projects: data });
    } catch (error) {
      console.error("Error fetching projects", error);
    }
  },

  fetchAll: async () => {
    set({ loading: true });
    await Promise.all([get().fetchLeads(), get().fetchProducts(), get().fetchProjects()]);
    set({ loading: false });
  },

  updateLeadStatus: async (id, status) => {
    try {
      const updated = await api.updateLeadStatus(id, status);
      set((state) => ({
        leads: state.leads.map((lead) => lead.id === id ? updated : lead)
      }));
    } catch (error) {
      console.error("Error updating lead", error);
    }
  },
  
  deleteLead: async (id) => {
    try {
      await api.deleteLead(id);
      set((state) => ({
        leads: state.leads.filter((lead) => String(lead.id) !== String(id))
      }));
    } catch (error) {
      console.error("Error deleting lead", error);
    }
  },

  addProduct: async (formData) => {
    try {
      const newProduct = await api.createProduct(formData);
      set((state) => ({
        products: [newProduct, ...state.products]
      }));
    } catch (error) {
      console.error("Error adding product", error);
    }
  },
  
  deleteProduct: async (id) => {
    try {
      await api.deleteProduct(id);
      set((state) => ({
        products: state.products.filter((p) => String(p.id) !== String(id))
      }));
    } catch (error) {
      console.error("Error deleting product", error);
    }
  },

  addProject: async (formData) => {
    try {
      const newProject = await api.createProject(formData);
      set((state) => ({
        projects: [newProject, ...state.projects]
      }));
    } catch (error) {
      console.error("Error adding project", error);
    }
  },
  
  deleteProject: async (id) => {
    try {
      await api.deleteProject(id);
      set((state) => ({
        projects: state.projects.filter((p) => String(p.id) !== String(id))
      }));
    } catch (error) {
      console.error("Error deleting project", error);
    }
  }
}));
