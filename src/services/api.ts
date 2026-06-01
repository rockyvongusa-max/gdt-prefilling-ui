import axios from 'axios';
import type {
  Enterprise,
  TaxDeclaration,
  Invoice,
  TaxPayment,
  DashboardKPIs,
  BusinessProfile,
  LoginRequest,
  LoginResponse,
  PaginatedResponse,
} from '../types';

// ─── Axios Instance ────────────────────────────────────────
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8080/api',
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
});

// ─── Request Interceptor: Add JWT ─────────────────────────
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('gdt_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ─── Response Interceptor: Handle 401 ─────────────────────
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('gdt_token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// ─── Auth ─────────────────────────────────────────────────
export const authApi = {
  login: (data: LoginRequest) =>
    api.post<LoginResponse>('/auth/login', data),
};

// ─── Dashboard ─────────────────────────────────────────────
export const dashboardApi = {
  getKPIs: () => api.get<DashboardKPIs>('/dashboard/kpis'),
};

// ─── Enterprises ──────────────────────────────────────────
export const enterpriseApi = {
  list: (params?: { page?: number; pageSize?: number; search?: string; status?: string }) =>
    api.get<PaginatedResponse<Enterprise>>('/enterprises', { params }),

  getById: (id: string) =>
    api.get<Enterprise>(`/enterprises/${id}`),
};

// ─── Declarations ─────────────────────────────────────────
export const declarationApi = {
  list: (params?: { page?: number; pageSize?: number; type?: string; period?: string }) =>
    api.get<PaginatedResponse<TaxDeclaration>>('/declarations', { params }),

  getById: (id: string) =>
    api.get<TaxDeclaration>(`/declarations/${id}`),

  create: (data: Partial<TaxDeclaration>) =>
    api.post<TaxDeclaration>('/declarations', data),

  update: (id: string, data: Partial<TaxDeclaration>) =>
    api.put<TaxDeclaration>(`/declarations/${id}`, data),
};

// ─── Invoices ─────────────────────────────────────────────
export const invoiceApi = {
  list: (params?: { page?: number; pageSize?: number; type?: 'Purchase' | 'Sales' | 'Other' }) =>
    api.get<PaginatedResponse<Invoice>>('/invoices', { params }),

  getById: (id: string) =>
    api.get<Invoice>(`/invoices/${id}`),
};

// ─── Tax Payments ─────────────────────────────────────────
export const paymentApi = {
  getStatus: (params?: { branch?: string; date?: string; status?: string }) =>
    api.get<{ payments: TaxPayment[]; summary: DashboardKPIs }>('/payments/status', { params }),
};

// ─── Business Profile ─────────────────────────────────────
export const profileApi = {
  get: () => api.get<BusinessProfile>('/business-profile'),

  update: (data: Partial<BusinessProfile>) =>
    api.put<BusinessProfile>('/business-profile', data),
};

// ─── Mock Data Helpers (dev only) ────────────────────────
// These use localStorage to simulate a backend during development
export const mockApi = {
  getMockEnterprises: (): Enterprise[] => [
    {
      id: '1',
      tin: 'E002-900000001',
      name: 'Coffee Rodenh Khmer',
      type: 'Medium',
      taxAuthority: 'Tuol Kork Branch',
      status: 'Active',
      branch: '002-Tuol Kork',
      address: 'St. 168, Sangkat Toeuk Laak 3, Khan Tuol Kork',
      contact: '012 345 678',
      email: 'info@coffeeroden.com',
    },
    {
      id: '2',
      tin: 'E002-900000002',
      name: 'Phnom Penh Trading Co.',
      type: 'Small',
      taxAuthority: 'Tuol Kork Branch',
      status: 'Active',
      branch: '002-Tuol Kork',
      address: 'St. 45, Khan Tuol Kork',
      contact: '085 123 456',
      email: 'contact@pp-trading.com',
    },
    {
      id: '3',
      tin: 'E002-900000003',
      name: 'Siem Reap Restaurant',
      type: 'Small',
      taxAuthority: 'Siem Reap Branch',
      status: 'Pending',
      branch: '003-Siem Reap',
      address: 'Sivatha Blvd, Siem Reap',
      contact: '063 987 654',
      email: 'hello@sr-restaurant.com',
    },
    {
      id: '4',
      tin: 'E002-900000004',
      name: 'Battambang Café',
      type: 'Small',
      taxAuthority: 'Battambang Branch',
      status: 'Active',
      branch: '004-Battambang',
      address: 'St. 1, Battambang',
      contact: '053 111 222',
      email: 'info@bb-cafe.com',
    },
    {
      id: '5',
      tin: 'E002-900000005',
      name: 'Sihanoukville Seafood',
      type: 'Medium',
      taxAuthority: 'Sihanoukville Branch',
      status: 'Inactive',
      branch: '005-Sihanoukville',
      address: 'Ek Phnom, Sihanoukville',
      contact: '034 555 666',
      email: 'contact@sv-seafood.com',
    },
  ],

  getMockInvoices: (): Invoice[] => [
    { id: '1', invoiceNumber: 'INV2020001', date: '05-01-2020', type: 'Sales', enterpriseId: '1', enterpriseName: 'Coffee Rodenh Khmer', amount: 250000, taxRate: 10, taxAmount: 25000, status: 'Unpaid' },
    { id: '2', invoiceNumber: 'INV2020002', date: '15-01-2020', type: 'Sales', enterpriseId: '1', enterpriseName: 'Coffee Rodenh Khmer', amount: 1000000, taxRate: 0, taxAmount: 0, status: 'Paid' },
    { id: '3', invoiceNumber: 'INV2020003', date: '20-01-2020', type: 'Sales', enterpriseId: '1', enterpriseName: 'Coffee Rodenh Khmer', amount: 500000, taxRate: 10, taxAmount: 50000, status: 'Unpaid' },
    { id: '4', invoiceNumber: 'INV2020004', date: '30-01-2020', type: 'Purchase', enterpriseId: '1', enterpriseName: 'Coffee Rodenh Khmer', amount: 750000, taxRate: 5, taxAmount: 37500, status: 'Paid' },
    { id: '5', invoiceNumber: 'INV2020005', date: '01-02-2020', type: 'Sales', enterpriseId: '1', enterpriseName: 'Coffee Rodenh Khmer', amount: 100000, taxRate: 0, taxAmount: 0, status: 'Unpaid' },
  ],

  getMockDashboardKPIs: (): DashboardKPIs => ({
    totalTaxpayers: 100,
    totalRevenue: 100_000_000,
    recurringRevenue: 10_000_000,
    pendingTaxpayers: 90,
    pendingAmount: 500_000,
  }),

  getMockBusinessProfile: (): BusinessProfile => ({
    id: '1',
    legalName: 'Coffee Rodenh Khmer Co., Ltd',
    tin: 'E002-900000001',
    branch: '002-Tuol Kork',
    status: 'Active',
    address: 'St. 168, Sangkat Toeuk Laak 3, Khan Tuol Kork',
    contactNumber: '012 345 678',
    email: 'info@coffeeroden.com',
    principalActivity: 'Restaurant / Coffee Shop',
    numberOfEmployees: 10,
    registeredCapital: '10,000 USD',
    fiscalYearEnd: 'December 31',
  }),
};

export default api;
