import axios from 'axios';
import env from './env';
import { Contact, ContactFormData, ApiResponse } from '@/types/contact';

const api = axios.create({
  baseURL: env.API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const contactApi = {
  // Lấy danh sách tất cả contacts
  getAll: async (): Promise<Contact[]> => {
    try {
      const response = await api.get<ApiResponse<Contact[]>>(env.API_CONTACT_ENDPOINT);
      return response.data.data || [];
    } catch (error) {
      console.error('Error fetching contacts:', error);
      throw error;
    }
  },

  // Tạo contact mới
  create: async (data: ContactFormData): Promise<Contact> => {
    try {
      const response = await api.post<ApiResponse<Contact>>(env.API_CONTACT_ENDPOINT, data);
      return response.data.data!;
    } catch (error) {
      console.error('Error creating contact:', error);
      throw error;
    }
  },

  // Lấy contact theo ID
  getById: async (id: string): Promise<Contact> => {
    try {
      const response = await api.get<ApiResponse<Contact>>(`${env.API_CONTACT_ENDPOINT}/${id}`);
      return response.data.data!;
    } catch (error) {
      console.error('Error fetching contact:', error);
      throw error;
    }
  },

  // Cập nhật status của contact
  updateStatus: async (id: string, status: 'new' | 'read' | 'replied'): Promise<Contact> => {
    try {
      const response = await api.patch<ApiResponse<Contact>>(`${env.API_CONTACT_ENDPOINT}/${id}`, { status });
      return response.data.data!;
    } catch (error) {
      console.error('Error updating contact status:', error);
      throw error;
    }
  },
};

export default api; 