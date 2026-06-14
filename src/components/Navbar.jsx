"use client";

import { useState } from "react";
import Link from "next/link";
import { signOut, useSession } from "@/lib/auth-client";
import { Button } from "@heroui/react";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { data: session, isPending } = useSession();
  const user = session?.user;

  const handleSignOut = async () => {
    await signOut();
  };
  const navLinks = [
    { label: "Browse Jobs", href: "/jobs" },
    { label: "Company", href: "/company" },
    { label: "Pricing", href: "/pricing" },
  ];

  return (
    <nav className="sticky top-0 z-50 border-b border-white/10 bg-[#0B0B0F]/80 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-2xl border-white/10 bg-zinc-950/80 shadow-[0_10px_40px_rgba(0,0,0,0.35)] backdrop-blur-xl">
        <div className="flex h-20 items-center justify-between px-6 lg:px-8">
          <Link href="/" className="select-none text-3xl font-bold tracking-tight">
            <span className="text-sky-500">hire</span>
            <span className="text-orange-500">loop</span>
          </Link>

          <div className="hidden items-center md:flex">
            <ul className="flex items-center gap-10">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm font-medium text-zinc-200 transition-all hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mx-10 h-5 w-px bg-white/15" />
            <div className="flex items-center gap-6">
              {
              user ? 
               <>
               Hi, {user.name || user.email}!
               <Button onClick={handleSignOut}  variant ="secondary">
                Sign Out
              </Button>
               </>
              :
                <Link href="/auth/signin" className="text-sm font-medium text-violet-400">
                  Sign In
                </Link>
              }
              <Link
                href="/auth/signup"
                className="rounded-xl bg-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-lg transition-all hover:bg-violet-500"
              >
                Get Started
              </Link>
            </div>
          </div>

          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            <svg className="h-6 w-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
              />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
}