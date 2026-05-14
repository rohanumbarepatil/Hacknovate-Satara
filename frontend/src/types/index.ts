export type UserRole = "citizen" | "responder" | "admin";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

export interface Incident {
  id: string;
  type: string;
  severity: "low" | "moderate" | "high" | "critical";
  status: "open" | "assigned" | "resolved";
  location: string;
  createdAt: string;
}

export interface AlertItem {
  id: string;
  title: string;
  message: string;
  level: "info" | "warning" | "danger" | "critical";
  createdAt: string;
}
