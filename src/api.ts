import axios from "axios";
import { Host, HostGroup, MergeRequest } from "./types";

const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:8080/api";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

/**
 * API service for host management operations
 */
export const hostApi = {
  /**
   * Fetches all host groups with optional search filter
   */
  getAllHostGroups: async (search?: string): Promise<HostGroup[]> => {
    const params = search ? { search } : {};
    const response = await api.get<HostGroup[]>("/hosts/groups", { params });
    return response.data;
  },

  /**
   * Fetches a specific host group by ID
   */
  getHostGroup: async (groupId: string): Promise<HostGroup> => {
    const response = await api.get<HostGroup>(`/hosts/groups/${groupId}`);
    return response.data;
  },

  /**
   * Fetches a single host by ID
   */
  getHostById: async (id: string): Promise<Host> => {
    const response = await api.get<Host>(`/hosts/${id}`);
    return response.data;
  },

  /**
   * Adds a new host record
   */
  addHost: async (host: Partial<Host>): Promise<Host> => {
    const response = await api.post<Host>("/hosts", host);
    return response.data;
  },

  /**
   * Merges multiple hosts into a consolidated record
   */
  mergeHosts: async (hostIds: string[]): Promise<Host> => {
    const request: MergeRequest = { hostIds };
    const response = await api.post<Host>("/hosts/merge", request);
    return response.data;
  },

  /**
   * Deletes a host by ID
   */
  deleteHost: async (id: string): Promise<void> => {
    await api.delete(`/hosts/${id}`);
  },
};

export default api;
