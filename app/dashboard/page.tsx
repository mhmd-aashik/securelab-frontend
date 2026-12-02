"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";

type User = {
  id: string;
  name: string;
  email: string;
  role: string;
};

export default function DashboardPage() {
  const router = useRouter();

  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = sessionStorage.getItem("accessToken");

    if (!token) {
      router.replace("/login");
      return;
    }

    api<User>("/auth/me", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then(setUser)
      .catch(() => {
        sessionStorage.removeItem("accessToken");
        router.replace("/login");
      })
      .finally(() => setLoading(false));
  }, [router]);

  const logout = () => {
    sessionStorage.removeItem("accessToken");
    router.replace("/login");
  };

  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-slate-950 text-white">
        Loading...
      </main>
    );
  }

  if (!user) return null;

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <header className="flex items-center justify-between border-b border-slate-800 p-6">
        <h1 className="text-xl font-bold">SecureLab</h1>

        <button
          onClick={logout}
          className="rounded-lg bg-red-600 px-4 py-2 hover:bg-red-700"
        >
          Logout
        </button>
      </header>

      <section className="max-w-5xl mx-auto p-6">
        <h2 className="text-3xl font-bold">Welcome, {user.name}</h2>

        <p className="mt-2 text-slate-400">Application Security Laboratory</p>

        <div className="mt-8 rounded-xl border border-slate-800 bg-slate-900 p-6">
          <h3 className="text-xl font-semibold mb-4">Account Information</h3>

          <div className="space-y-3 break-all">
            <p>User ID: {user.id}</p>
            <p>Name: {user.name}</p>
            <p>Email: {user.email}</p>
            <p>Role: {user.role}</p>
          </div>
        </div>

        <div className="mt-6 rounded-xl border border-green-800 bg-green-950/30 p-6">
          <h3 className="font-semibold text-green-400">
            Authentication successful
          </h3>

          <p className="mt-2 text-slate-400">
            Your JWT has been validated by the backend.
          </p>
        </div>
      </section>
    </main>
  );
}
