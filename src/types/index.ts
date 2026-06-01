// ─── Enterprise ────────────────────────────────────────────
export interface Enterprise {
  id: string;
  tin: string;
  name: string;
  type: 'Small' | 'Medium' | 'Large';
  taxAuthority: string;
  status: 'Active' | 'Inactive' | 'Pending';
  branch?: string;
  address?: string;
  contact?: string;
  email?: string;
}

// ─── Tax Declaration ──────────────────────────────────────
export type DeclarationType = 'Monthly' | 'Quarterly' | 'Annual';
export type DeclarationStatus = 'Draft' | 'Submitted' | 'Approved' | 'Rejected';

export interface GoodsLine {
  id: string;
  description: string;
  unit: string;
  quantity: number;
  unitPrice: number;
  taxRate: number;
  taxAmount: number;
}

export interface TaxDeclaration {
  id: string;
  type: DeclarationType;
  period: string; // e.g. "01-2020"
  enterpriseId: string;
  enterpriseName?: string;
  status: DeclarationStatus;
  goods: GoodsLine[];
  totalAmount: number;
  totalTax: number;
  submittedAt?: string;
}

// ─── Invoice ─────────────────────────────────────────────
export type InvoiceType = 'Purchase' | 'Sales' | 'Other';
export type InvoiceStatus = 'Paid' | 'Unpaid';

export interface Invoice {
  id: string;
  invoiceNumber: string;
  date: string; // e.g. "05-01-2020"
  type: InvoiceType;
  enterpriseId?: string;
  enterpriseName?: string;
  amount: number;
  taxRate: number;
  taxAmount: number;
  status: InvoiceStatus;
}

// ─── Tax Payment ─────────────────────────────────────────
export interface TaxPayment {
  id: string;
  date: string;
  type: string;
  totalAmount: number;
  taxRate: number;
  taxAmount: number;
  status: 'Pending' | 'Paid';
}

// ─── KPI Cards ───────────────────────────────────────────
export type KPIColor = 'blue' | 'green' | 'amber' | 'red' | 'purple';

export interface KPICard {
  label: string;
  value: string | number;
  color: KPIColor;
  prefix?: string;
  suffix?: string;
}

// ─── Dashboard ───────────────────────────────────────────
export interface ChartData {
  name: string;
  value: number;
}

export interface DashboardKPIs {
  totalTaxpayers: number;
  totalRevenue: number;
  recurringRevenue: number;
  pendingTaxpayers: number;
  pendingAmount: number;
}

// ─── Business Profile ─────────────────────────────────────
export interface BusinessProfile {
  id: string;
  logo?: string;
  legalName: string;
  tin: string;
  branch: string;
  status: 'Active' | 'Inactive';
  address: string;
  contactNumber: string;
  email: string;
  principalActivity: string;
  numberOfEmployees: number;
  registeredCapital: string;
  fiscalYearEnd: string;
}

// ─── Auth ────────────────────────────────────────────────
export interface LoginRequest {
  userId: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  user: {
    id: string;
    name: string;
    role: string;
  };
}

// ─── API Response Wrappers ────────────────────────────────
export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
}

export interface ApiError {
  message: string;
  code?: string;
}
