"use server";

import { setAdminSession } from "@/lib/auth";
import { redirect } from "next/navigation";

export async function setAdminSessionAction(username?: string, password?: string) {
  const adminUsername = process.env.ADMIN_USERNAME || 'admin';
  const adminPassword = process.env.ADMIN_PASSWORD || 'admin123';

  if (username === adminUsername && password === adminPassword) {
    await setAdminSession();
    redirect("/admin/dashboard");
  }
  
  return { success: false, error: "Invalid username or password" };
}
