"use client";
import Link from "next/link";
import { useState } from "react";
import { useAuth } from "./AuthProvider";

export default function Navbar() {
  const { user, loading, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="border-b border-gray-100 bg-white">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
        <Link href="/" className="text-xl font-extrabold">
          ♻ Sort<span className="text-green-600">N</span>Track
        </Link>
        <button className="btn-light md:hidden" onClick={() => setOpen(!open)} aria-label="Menu">☰</button>
        <div className={`${open ? "flex" : "hidden"} w-full flex-col gap-3 text-sm font-medium md:flex md:w-auto md:flex-row md:items-center md:gap-6`}>
          <Link href="/services" onClick={close}>Pickup Services</Link>
          <Link href="/guide" onClick={close}>Sorting Guide</Link>
          {!loading && user && (
            <>
              <Link href="/dashboard" onClick={close}>Dashboard</Link>
              <button className="btn-light" onClick={logout}>Logout</button>
            </>
          )}
          {!loading && !user && (
            <>
              <Link href="/login" onClick={close}>Login</Link>
              <Link href="/register" onClick={close} className="btn text-center">Register</Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}
