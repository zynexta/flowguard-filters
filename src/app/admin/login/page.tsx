"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Lock, AlertCircle, ArrowLeft, Loader2, Eye, EyeOff } from "lucide-react";
import { FlowGuardLogo } from "@/components/brand/FlowGuardLogo";

export default function AdminLoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Invalid credentials");
        setIsLoading(false);
        return;
      }

      router.push("/admin");
      router.refresh();
    } catch {
      setError("Network error while signing in");
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-carbon-diagonal flex flex-col justify-center px-4 py-12">
      <div className="mx-auto w-full max-w-md border border-neutral-800 bg-white p-8 shadow-2xl">
        <div className="flex items-center justify-between border-b border-neutral-200 pb-5">
          <FlowGuardLogo variant="light" compact />
          <span className="bg-[#171717] px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-white">
            Admin Portal
          </span>
        </div>

        <div className="mt-6">
          <h1 className="text-xl font-black tracking-tight text-neutral-900">
            Catalogue Management Sign In
          </h1>
          <p className="mt-1 text-sm text-neutral-600">
            Sign in to manage FlowGuard automotive filter products and categories.
          </p>
        </div>

        {error && (
          <div className="mt-5 flex items-start gap-2.5 border border-red-200 bg-red-50 p-3.5 text-sm text-red-800">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#8B1218]" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700">
              Username
            </label>
            <input
              type="text"
              required
              autoComplete="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="admin"
              className="mt-1.5 h-11 w-full border border-neutral-300 bg-white px-3.5 text-sm text-neutral-900 focus:border-[#8B1218] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700">
              Password
            </label>
            <div className="relative mt-1.5">
              <input
                type={showPassword ? "text" : "password"}
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="h-11 w-full border border-neutral-300 bg-white pl-3.5 pr-11 text-sm text-neutral-900 focus:border-[#8B1218] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-neutral-400 hover:text-neutral-800 transition-colors"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="mt-2 inline-flex w-full items-center justify-center gap-2 bg-[#8B1218] px-5 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#680C11] transition-colors disabled:opacity-60"
          >
            {isLoading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" /> Signing In...
              </>
            ) : (
              <>
                <Lock className="h-4 w-4" /> Sign In to Admin
              </>
            )}
          </button>
        </form>

        <div className="mt-6 border-t border-neutral-200 pt-4 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-neutral-600 hover:text-[#8B1218] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Return to Public Website
          </Link>
        </div>
      </div>
    </div>
  );
}
