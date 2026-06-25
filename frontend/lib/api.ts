import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export interface AppointmentData {
  patientName: string;
  phone: string;
  email?: string;
  preferredDate: string;
  preferredTime: string;
  notes?: string;
}

export interface ContactData {
  name: string;
  email: string;
  message: string;
}

export interface Review {
  _id: string;
  patientName: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface BlogPost {
  _id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  thumbnail: string;
  author: string;
  publishedAt: string;
}

export const createAppointment = (data: AppointmentData) =>
  api.post('/appointments', data);

export const getReviews = () => api.get<{ success: boolean; data: Review[] }>('/reviews');

export const getBlogPosts = () =>
  api.get<{ success: boolean; data: BlogPost[] }>('/blog');

export const getBlogPost = (slug: string) =>
  api.get<{ success: boolean; data: BlogPost }>(`/blog/${slug}`);

export const submitContact = (data: ContactData) => api.post('/contact', data);

export default api;
