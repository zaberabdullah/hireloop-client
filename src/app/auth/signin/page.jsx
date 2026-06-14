"use client";

import { useState } from "react";
import Link from "next/link";
import { authClient, signIn } from "@/lib/auth-client"; 

// HeroUI v3 components
import { Button, TextField, Input, Label, InputGroup } from "@heroui/react";

// Gravity UI icons
import { Lock, At, Eye, EyeSlash, ArrowRight } from "@gravity-ui/icons";

export default function SignInPage() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      const { error } = await signIn.email({
        email: form.email.trim(),
        password: form.password,
      });

      if (error) {
        setError(error.message || "Invalid email or password.");
      } else {
        // Redirect logic will happen automatically via Better Auth
        window.location.href = "/"; 
      }
    } catch (err) {
      setError("An unexpected error occurred.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center px-4 py-12 relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full bg-violet-700/10 blur-[120px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] rounded-full bg-indigo-600/10 blur-[100px]" />
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
      </div>

      <div className="w-full max-w-md relative z-10">
        <div className="bg-[#111118] border border-white/[0.07] rounded-2xl p-8 shadow-2xl shadow-black/60">
          <div className="mb-8">
            <h1 className="text-2xl font-semibold text-white tracking-tight">Sign in</h1>
            <p className="text-sm text-zinc-500 mt-1">Welcome back! Please enter your details.</p>
          </div>

          {error && (
            <div className="mb-5 flex items-start gap-3 bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3">
              <p className="text-sm text-red-400">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <TextField isDisabled={isLoading} className="flex flex-col gap-1.5">
              <Label className="text-sm font-medium text-zinc-400">Email</Label>
              <InputGroup className="rounded-xl border border-white/[0.08] bg-white/[0.03] focus-within:border-violet-500/60 transition-colors">
                <InputGroup.Prefix className="pl-3 text-zinc-500"><At width={16} /></InputGroup.Prefix>
                <Input value={form.email} onChange={handleChange("email")} type="email" placeholder="you@example.com" className="bg-transparent text-white px-3 py-2.5 text-sm outline-none w-full" />
              </InputGroup>
            </TextField>

            <TextField isDisabled={isLoading} className="flex flex-col gap-1.5">
              <Label className="text-sm font-medium text-zinc-400">Password</Label>
              <InputGroup className="rounded-xl border border-white/[0.08] bg-white/[0.03] focus-within:border-violet-500/60 transition-colors">
                <InputGroup.Prefix className="pl-3 text-zinc-500"><Lock width={16} /></InputGroup.Prefix>
                <Input type={showPassword ? "text" : "password"} value={form.password} onChange={handleChange("password")} placeholder="••••••••" className="bg-transparent text-white px-3 py-2.5 text-sm outline-none w-full" />
                <InputGroup.Suffix className="pr-3">
                  <button type="button" onClick={() => setShowPassword(!showPassword)} className="text-zinc-500 hover:text-zinc-300">
                    {showPassword ? <EyeSlash width={16} /> : <Eye width={16} />}
                  </button>
                </InputGroup.Suffix>
              </InputGroup>
            </TextField>

            <Button type="submit" isLoading={isLoading} className="w-full bg-violet-600 hover:bg-violet-500 text-white font-medium rounded-xl h-11 mt-1 transition-colors">
              {isLoading ? "Signing in..." : "Sign in"}
            </Button>
          </form>

          <hr className="my-6 border-white/[0.06]" />

          <p className="text-center text-sm text-zinc-500">
            New to HireLoop?{" "}
            <Link href="/auth/signup" className="text-violet-400 hover:text-violet-300 font-medium transition-colors">
              Create one
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}