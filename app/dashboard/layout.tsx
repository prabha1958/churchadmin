"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import Sidebar from "../components/sidebar";
import { useAuth } from "../context/auth-provider";
import AdminNavigation from "../components/AdminNavigation";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { token, member, churchCode, loading, isAdmin } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (loading) return;
    if (!token || !member || !churchCode) {
      router.replace("/");
      return;
    }
    if (!isAdmin) router.replace("/");
  }, [loading, token, member, churchCode, isAdmin, router]);

  if (loading || !token || !member || !churchCode || !isAdmin) {
    return <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 text-center text-sm text-slate-600">Checking administrator session...</div>;
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <AdminNavigation />

      <main className="mx-auto w-full max-w-255 px-4 py-6 sm:px-6">
        {children}
      </main>
    </div>
  );
}
