import Link from "next/link";
import { LogoLinkedin, LogoGithub, LogoFacebook } from "@gravity-ui/icons";

export default function Footer() {
  const productLinks = [
    { label: "Job Discovery", href: "/jobs" },
    { label: "AI Resume Builder", href: "/resume-builder" },
    { label: "Companies", href: "/companies" },
    { label: "Salary Insights", href: "/salary-insights" },
  ];

  const navigationLinks = [
    { label: "Help Center", href: "/help-center" },
    { label: "Career Library", href: "/career-library" },
    { label: "Contact", href: "/contact" },
  ];

  const resourceLinks = [
    { label: "Brand Guidelines", href: "/brand-guidelines" },
    { label: "Newsroom", href: "/newsroom" },
    { label: "Blog", href: "/blog" },
  ];

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-black">
      {/* Background Glow */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-500/40 to-transparent" />

      {/* Background Pattern */}
      <div
        className="
          absolute inset-0 opacity-[0.03]
          [background-image:radial-gradient(circle_at_center,white_1px,transparent_1px)]
          [background-size:28px_28px]
        "
      />

      <div className="relative mx-auto max-w-7xl px-6 py-20 lg:px-8">
        {/* Top Section */}
        <div className="grid gap-16 lg:grid-cols-[1.8fr_1fr_1fr_1fr]">
          {/* Left Section */}
          <div className="flex flex-col justify-between">
            <div>
              {/* Logo */}
              <Link href="/" className="inline-flex items-center text-5xl font-bold">
                <span className="text-sky-500">hire</span>
                <span className="text-orange-500">loop</span>
              </Link>

              <p className="mt-8 max-w-sm text-base leading-8 text-zinc-500">
                The AI-native career platform. Built for people who take their work seriously.
              </p>
            </div>

            {/* Social Links */}
            <div className="mt-12 flex items-center gap-4">
              <Link
                href="#"
                className="rounded-xl bg-zinc-900 p-3 text-zinc-400 transition-all duration-200 hover:bg-zinc-800 hover:text-white"
              >
                <LogoLinkedin className="h-5 w-5" />
              </Link>

              <Link
                href="#"
                className="rounded-xl bg-zinc-900 p-3 text-zinc-400 transition-all duration-200 hover:bg-zinc-800 hover:text-white"
              >
                <LogoFacebook className="h-5 w-5" />
              </Link>
              
              <Link
                href="#"
                className="rounded-xl bg-zinc-900 p-3 text-zinc-400 transition-all duration-200 hover:bg-zinc-800 hover:text-white"
              >
                <LogoGithub className="h-5 w-5" />
              </Link>
            </div>
          </div>

          {/* Product */}
          <div>
            <h3 className="mb-6 text-lg font-semibold text-violet-400">Product</h3>

            <ul className="space-y-4">
              {productLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-zinc-500 transition-colors hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="mb-6 text-lg font-semibold text-violet-400">Navigation</h3>

            <ul className="space-y-4">
              {navigationLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-zinc-500 transition-colors hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="mb-6 text-lg font-semibold text-violet-400">Resources</h3>

            <ul className="space-y-4">
              {resourceLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-zinc-500 transition-colors hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-20 flex flex-col items-center justify-between gap-6 border-t border-white/10 pt-8 text-sm text-zinc-600 md:flex-row">
          <p>© {new Date().getFullYear()} HireLoop. All rights reserved.</p>

          <div className="flex flex-wrap items-center gap-6">
            <Link href="/terms" className="transition-colors hover:text-zinc-300">
              Terms & Conditions
            </Link>

            <Link href="/privacy" className="transition-colors hover:text-zinc-300">
              Privacy Policy
            </Link>

            <Link href="/cookies" className="transition-colors hover:text-zinc-300">
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
