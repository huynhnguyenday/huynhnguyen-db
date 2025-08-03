export interface Contact {
  _id: string;
  fullName: string;
  phone: string;
  email: string;
  message: string;
  status: "new" | "read" | "replied";
  createdAt: string;
  updatedAt: string;
}

export interface ContactFormData {
  fullName: string;
  phone: string;
  email: string;
  message: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}
