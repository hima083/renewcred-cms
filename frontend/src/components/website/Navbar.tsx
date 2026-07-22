"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/95 backdrop-blur-sm shadow-sm">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 lg:px-8 py-4">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-lg font-bold text-white shadow">
            R
          </div>

          <div>
            <h1 className="text-xl font-bold text-blue-700">
              RenewCred
            </h1>

            <p className="text-xs text-gray-500">
              Financial Solutions
            </p>
          </div>
        </Link>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-700">

          <Link
            href="/"
            className="transition hover:text-blue-600"
          >
            Home
          </Link>

          <Link
            href="/#about"
            className="transition hover:text-blue-600"
          >
            About
          </Link>

          <Link
            href="/#services"
            className="transition hover:text-blue-600"
          >
            Services
          </Link>

          <Link
            href="/#contact"
            className="transition hover:text-blue-600"
          >
            Contact
          </Link>

        </nav>

        {/* Admin Login */}
        <Link
          href="/admin/login"
          className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          Admin Login
        </Link>

      </div>
    </header>
  );
}
