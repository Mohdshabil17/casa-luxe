// Admin email + password login form using Supabase Auth.
"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

export function AdminLoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    if (password.length < 12) {
      setError("Admin password must be at least 12 characters.");
      return;
    }

    setLoading(true);
    try {
      const supabase = createSupabaseBrowserClient();
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (signInError) {
        setError("Invalid email or password.");
        return;
      }

      router.push("/admin");
      router.refresh();
    } catch {
      setError("Unable to sign in. Check Supabase configuration.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-[#EBE5DB] border border-[#D6CDBF] p-8 sm:p-10 space-y-6 max-w-md w-full"
    >
      <div>
        <p className="text-[10px] font-light uppercase tracking-[0.14em] text-[#9A7B4F]">
          Restricted Access
        </p>
        <h1 className="mt-2 font-serif text-3xl uppercase tracking-[0.04em] text-[#0A0A0A]">
          Admin Sign In
        </h1>
      </div>

      <div>
        <label
          htmlFor="admin-email"
          className="block text-[10px] font-light uppercase tracking-[0.14em] text-[#6A6A6A]"
        >
          Email
        </label>
        <input
          id="admin-email"
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="mt-1 w-full border-0 border-b border-[#0A0A0A]/30 bg-transparent py-2.5 text-sm font-light text-[#0A0A0A] focus:border-[#0A0A0A] focus:outline-none rounded-none"
        />
      </div>

      <div>
        <label
          htmlFor="admin-password"
          className="block text-[10px] font-light uppercase tracking-[0.14em] text-[#6A6A6A]"
        >
          Password
        </label>
        <input
          id="admin-password"
          type="password"
          required
          minLength={12}
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="mt-1 w-full border-0 border-b border-[#0A0A0A]/30 bg-transparent py-2.5 text-sm font-light text-[#0A0A0A] focus:border-[#0A0A0A] focus:outline-none rounded-none"
        />
        <p className="mt-2 text-[11px] font-light text-[#6A6A6A]">
          Minimum 12 characters with uppercase, lowercase, number, and symbol.
        </p>
      </div>

      {error && (
        <p role="alert" className="text-xs font-light text-[#9A7B4F]">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-[#0A0A0A] text-white border border-[#0A0A0A] py-4 text-[11px] font-light uppercase tracking-[0.14em] hover:bg-transparent hover:text-[#0A0A0A] transition-colors disabled:opacity-40 cursor-pointer rounded-none"
      >
        {loading ? "Signing In..." : "Sign In"}
      </button>
    </form>
  );
}
