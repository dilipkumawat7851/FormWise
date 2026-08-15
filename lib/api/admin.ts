import { AuditLogEntry } from "@/lib/types";
import { mockRequest } from "./mockClient";

export async function getAuditLogs(): Promise<AuditLogEntry[]> {
  // TODO: replace with GET {API_BASE_URL}/admin/audit-logs
  return mockRequest(
    [
      { user: "Rahul Sharma", action: "Uploaded Document", resource: "Income Certificate", timestamp: "15 Aug 2026 22:31", status: "Success" },
      { user: "Rahul Sharma", action: "Ran Validation", resource: "Domicile Certificate", timestamp: "15 Aug 2026 22:33", status: "Success" },
      { user: "Anita Verma", action: "Deleted Document", resource: "Old Marksheet.pdf", timestamp: "15 Aug 2026 21:58", status: "Success" },
      { user: "System", action: "Auto-Deletion", resource: "Temp storage cleanup", timestamp: "15 Aug 2026 20:00", status: "Success" },
      { user: "Vikram Rao", action: "Login Attempt", resource: "Account", timestamp: "15 Aug 2026 19:44", status: "Failed" },
    ],
    500
  );
}

export async function getAdminStats() {
  // TODO: replace with GET {API_BASE_URL}/admin/stats
  return mockRequest(
    {
      totalUsers: 1284,
      activeApplications: 342,
      documentsProcessed: 5901,
      validationWarnings: 27,
    },
    500
  );
}
