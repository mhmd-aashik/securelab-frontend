"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { api } from "@/lib/api";

type RegisterForm = {
  name: string;
  email: string;
  password: string;
};

export default function RegisterPage() {
  const router = useRouter();
  const [error, setError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterForm>();

  const onSubmit = async (data: RegisterForm) => {
    setError("");

    try {
      await api("/auth/register", {
        method: "POST",
        body: JSON.stringify(data),
      });

      router.push("/login");
    } catch (error) {
      setError(error instanceof Error ? error.message : "Registration failed");
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-950 text-white p-6">
      <div className="w-full max-w-md rounded-xl border border-slate-800 bg-slate-900 p-8">
        <h1 className="text-2xl font-bold">Create an account</h1>

        <p className="text-slate-400 mt-2 mb-6">SecureLab Registration</p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label htmlFor="name">Name</label>

            <input
              id="name"
              autoComplete="name"
              {...register("name", {
                required: "Name is required",
                minLength: {
                  value: 2,
                  message: "Minimum 2 characters",
                },
                maxLength: 100,
              })}
              placeholder="Your name"
              className="w-full mt-1 rounded-lg border border-slate-700 bg-slate-950 p-3"
            />

            <p className="text-red-400 text-sm">{errors.name?.message}</p>
          </div>

          <div>
            <label htmlFor="email">Email</label>

            <input
              id="email"
              type="email"
              autoComplete="email"
              {...register("email", {
                required: "Email is required",
                maxLength: 255,
              })}
              placeholder="you@example.com"
              className="w-full mt-1 rounded-lg border border-slate-700 bg-slate-950 p-3"
            />

            <p className="text-red-400 text-sm">{errors.email?.message}</p>
          </div>

          <div>
            <label htmlFor="password">Password</label>

            <input
              id="password"
              type="password"
              autoComplete="new-password"
              {...register("password", {
                required: "Password is required",
                minLength: {
                  value: 8,
                  message: "Minimum 8 characters",
                },
                maxLength: 128,
              })}
              placeholder="Enter password"
              className="w-full mt-1 rounded-lg border border-slate-700 bg-slate-950 p-3"
            />

            <p className="text-red-400 text-sm">{errors.password?.message}</p>
          </div>

          {error && (
            <p role="alert" className="text-red-400 text-sm">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-lg bg-blue-600 p-3 font-medium hover:bg-blue-700 disabled:opacity-50"
          >
            {isSubmitting ? "Creating account..." : "Register"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-400">
          Already have an account?{" "}
          <Link href="/login" className="text-blue-400">
            Login
          </Link>
        </p>
      </div>
    </main>
  );
}
