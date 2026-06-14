"use client";

import { useState } from "react";
import Link from "next/link";
import { authClient, signUp } from "@/lib/auth-client";

// HeroUI v3 — correct imports
import { Button, TextField, Input, Label, FieldError, InputGroup } from "@heroui/react";
import { Description, Radio, RadioGroup } from "@heroui/react";

// Gravity UI icons
import { Person, Lock, At, ArrowLeft, Eye, EyeSlash } from "@gravity-ui/icons";

export default function SignUpPage() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [role, setRole] = useState("seeker");

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    setError("");
    setSuccess("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!form.name.trim()) {
      setError("Please enter your full name.");
      return;
    }
    if (!form.email.trim()) {
      setError("Please enter your email address.");
      return;
    }
    if (form.password.length < 8) {
      setError("Password must be at least 8 characters long.");
      return;
    }

    setIsLoading(true);

    try {
      const { data, error: authError } = await signUp.email({
        name: form.name.trim(),
        email: form.email.trim(),
        role,
        password: form.password,
        callbackURL: "/",
      });

      if (authError) {
        setError(authError.message || "Something went wrong. Please try again.");
      } else {
        setSuccess("Account created successfully!");
        setForm({ name: "", email: "", password: "" });
      }
    } catch (err) {
      setError("An unexpected error occurred. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center px-4 py-12 pt-20 relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full bg-violet-700/10 blur-[120px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] rounded-full bg-indigo-600/10 blur-[100px]" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="w-full max-w-md relative z-10">
        {/* Back link */}
        <Link
          href="/auth/signin"
          className="inline-flex items-center gap-2 text-sm text-zinc-500 hover:text-zinc-300 transition-colors mb-3 group"
        >
          <ArrowLeft width={14} height={14} className="group-hover:-translate-x-0.5 transition-transform" />
          Back to sign in
        </Link>

        {/* Card */}
        <div className="bg-[#111118] border border-white/[0.07] rounded-2xl p-8 shadow-2xl shadow-black/60">
          {/* Header */}
          <div className="mb-8">
            <div className="w-10 h-10 rounded-xl bg-violet-600/20 border border-violet-500/30 flex items-center justify-center mb-4">
              <Person width={18} height={18} className="text-violet-400" />
            </div>
            <h1 className="text-2xl font-semibold text-white tracking-tight">Create an account</h1>
            <p className="text-sm text-zinc-500 mt-1">Join us today — it only takes a minute.</p>
          </div>

          {/* Error banner */}
          {error && (
            <div className="mb-5 flex items-start gap-3 bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3">
              <span className="mt-0.5 shrink-0 w-4 h-4 rounded-full bg-red-500/20 flex items-center justify-center">
                <span className="w-1.5 h-1.5 rounded-full bg-red-400 block" />
              </span>
              <p className="text-sm text-red-400 leading-snug">{error}</p>
            </div>
          )}

          {/* Success banner */}
          {success && (
            <div className="mb-5 flex items-start gap-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl px-4 py-3">
              <span className="mt-0.5 shrink-0 w-4 h-4 rounded-full bg-emerald-500/20 flex items-center justify-center">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 block" />
              </span>
              <p className="text-sm text-emerald-400 leading-snug">{success}</p>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Full Name */}
            <TextField isDisabled={isLoading} className="flex flex-col gap-1.5">
              <Label className="text-sm font-medium text-zinc-400">Full Name</Label>
              <InputGroup className="rounded-xl border border-white/[0.08] bg-white/[0.03] hover:border-white/[0.15] focus-within:border-violet-500/60 transition-colors">
                <InputGroup.Prefix className="pl-3 text-zinc-500">
                  <Person width={16} height={16} />
                </InputGroup.Prefix>
                <Input
                  value={form.name}
                  onChange={handleChange("name")}
                  placeholder="John Doe"
                  autoComplete="name"
                  className="bg-transparent text-white placeholder:text-zinc-600 px-3 py-2.5 text-sm outline-none w-full"
                />
              </InputGroup>
            </TextField>

            {/* Email */}
            <TextField isDisabled={isLoading} className="flex flex-col gap-1.5">
              <Label className="text-sm font-medium text-zinc-400">Email</Label>
              <InputGroup className="rounded-xl border border-white/[0.08] bg-white/[0.03] hover:border-white/[0.15] focus-within:border-violet-500/60 transition-colors">
                <InputGroup.Prefix className="pl-3 text-zinc-500">
                  <At width={16} height={16} />
                </InputGroup.Prefix>
                <Input
                  type="email"
                  value={form.email}
                  onChange={handleChange("email")}
                  placeholder="you@example.com"
                  autoComplete="email"
                  className="bg-transparent text-white placeholder:text-zinc-600 px-3 py-2.5 text-sm outline-none w-full"
                />
              </InputGroup>
            </TextField>

            {/* Password */}
            <TextField isDisabled={isLoading} className="flex flex-col gap-1.5">
              <Label className="text-sm font-medium text-zinc-400">Password</Label>
              <InputGroup className="rounded-xl border border-white/[0.08] bg-white/[0.03] hover:border-white/[0.15] focus-within:border-violet-500/60 transition-colors">
                <InputGroup.Prefix className="pl-3 text-zinc-500">
                  <Lock width={16} height={16} />
                </InputGroup.Prefix>
                <Input
                  type={showPassword ? "text" : "password"}
                  value={form.password}
                  onChange={handleChange("password")}
                  placeholder="Min. 8 characters"
                  autoComplete="new-password"
                  className="bg-transparent text-white placeholder:text-zinc-600 px-3 py-2.5 text-sm outline-none w-full"
                />
                <InputGroup.Suffix className="pr-3">
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="text-zinc-500 hover:text-zinc-300 transition-colors p-0.5"
                    tabIndex={-1}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeSlash width={16} height={16} /> : <Eye width={16} height={16} />}
                  </button>
                </InputGroup.Suffix>
              </InputGroup>
            </TextField>

            {/* Role selection */}
            <div className="flex flex-col gap-4">
              <Label>Who You Are?</Label>
              <RadioGroup defaultValue="seeker" name="role" onChange={value=> setRole(value)} orientation="horizontal">
                <Radio selected value="seeker">
                  <Radio.Control>
                    <Radio.Indicator />
                  </Radio.Control>
                  <Radio.Content>
                    <Label>Job Seeker</Label>
                  
                  </Radio.Content>
                </Radio>
                <Radio value="recruiter">
                  <Radio.Control>
                    <Radio.Indicator />
                  </Radio.Control>
                  <Radio.Content>
                    <Label>Recruiter</Label>
                  </Radio.Content>
                </Radio>
              </RadioGroup>
            </div>

            {/* Submit */}
            <Button
              type="submit"
              isLoading={isLoading}
              className="w-full bg-violet-600 hover:bg-violet-500 active:bg-violet-700 text-white font-medium rounded-xl h-11 mt-1 transition-colors"
            >
              {isLoading ? "Creating account…" : "Create account"}
            </Button>
          </form>

          <hr className="my-6 border-white/[0.06]" />

          {/* Sign in link */}
          <p className="text-center text-sm text-zinc-500">
            Already have an account?{" "}
            <Link href="/auth/signin" className="text-violet-400 hover:text-violet-300 font-medium transition-colors">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
