import { AuthUser } from "@/lib/types";
import { mockRequest } from "./mockClient";

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
}

const DEMO_USER: AuthUser = {
  id: "usr_01",
  fullName: "Rahul Sharma",
  email: "rahul@example.com",
  role: "USER",
};

export async function login(payload: LoginPayload): Promise<AuthUser> {
  // TODO: replace with POST {API_BASE_URL}/auth/login
  if (!payload.email || !payload.password) {
    throw new Error("Email and password are required.");
  }
  return mockRequest({ ...DEMO_USER, email: payload.email }, 600);
}

export async function register(payload: RegisterPayload): Promise<AuthUser> {
  // TODO: replace with POST {API_BASE_URL}/auth/register
  if (payload.password !== payload.confirmPassword) {
    throw new Error("Passwords do not match");
  }
  return mockRequest(
    { ...DEMO_USER, fullName: payload.fullName, email: payload.email },
    700
  );
}

export async function getCurrentUser(): Promise<AuthUser> {
  // Demo-only role switch so the RBAC/admin UI can be demonstrated without a
  // real backend. A production build would derive role from the session.
  const demoRole =
    typeof window !== "undefined" ? window.localStorage.getItem("formwise_demo_role") : null;
  const role: AuthUser["role"] = demoRole === "ADMIN" ? "ADMIN" : "USER";
  return mockRequest({ ...DEMO_USER, role }, 200);
}

export function setDemoRole(role: AuthUser["role"]) {
  if (typeof window !== "undefined") {
    window.localStorage.setItem("formwise_demo_role", role);
  }
}
