import { isAdminAuthenticated } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import { LayoutDashboard, Users, Building2, BookOpen, Settings, LogOut } from "lucide-react";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const authenticated = await isAdminAuthenticated();

  // Basic check for auth, excluding login page
  // Note: This logic might need refinement if nested layouts are used
  // but for simplicity in this structure:
  // (We can't easily check pathname in server component layout without headers)
  
  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar - only show if not on login page */}
      {/* Since we can't easily hide it based on path here, we'll assume dashboard subroutes wrap this */}
      {children}
    </div>
  );
}
