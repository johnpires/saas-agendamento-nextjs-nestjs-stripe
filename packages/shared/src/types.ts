// Tipos compartilhados entre frontend e backend

export type Plan = "FREE" | "PRO" | "ENTERPRISE";
export type UserRole = "ADMIN" | "PROVIDER";
export type AppointmentStatus = "PENDING" | "CONFIRMED" | "CANCELLED" | "COMPLETED";

export interface Organization {
  id: string;
  name: string;
  slug: string;
  plan: Plan;
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  organizationId: string;
}

export interface Service {
  id: string;
  name: string;
  description?: string;
  durationMinutes: number;
  price: number;
  availability: Availability[];
}

export interface Availability {
  id: string;
  dayOfWeek: number;
  startTime: string;
  endTime: string;
}

export interface Appointment {
  id: string;
  service: Service;
  clientName: string;
  clientEmail: string;
  startTime: string;
  endTime: string;
  status: AppointmentStatus;
  notes?: string;
  createdAt: string;
}

export interface PlanLimits {
  appointmentsPerMonth: number | typeof Infinity;
  users: number | typeof Infinity;
  services: number | typeof Infinity;
  emailNotifications: boolean;
}

export const PLAN_LIMITS: Record<Plan, PlanLimits> = {
  FREE: { appointmentsPerMonth: 5, users: 1, services: 1, emailNotifications: false },
  PRO: { appointmentsPerMonth: Infinity, users: 3, services: 10, emailNotifications: true },
  ENTERPRISE: { appointmentsPerMonth: Infinity, users: Infinity, services: Infinity, emailNotifications: true },
};
