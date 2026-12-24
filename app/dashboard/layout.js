"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { useAuth } from "@/components/AuthProvider";
import { Loading } from "@/components/ui";

// Each role gets its own menu
const menus = {
  resident: [["", "Overview"], ["/bookings", "My Bookings"], ["/classify", "AI Classifier"]],
  collector: [["", "Overview"], ["/bookings", "Jobs"]],
  admin: [["", "Overview"], ["/users", "Users"], ["/services", "Services"], ["/bookings", "Bookings"], ["/payments", "Payments"], ["/sms", "SMS Log"]],
};

// Private route: every page under /dashboard passes through here.
// This is for user experience only. The real protection is on the server.
export default function DashboardLayout({ children }) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const path = usePathname();

  useEffect(() => {
    if (!loading && !user) router.replace(`/login?next=${encodeURIComponent(path)}`);
  }, [loading, user, path, router]);

  if (loading || !user) return <Loading />;

  const menu = menus[user.role];
  const sub = path.replace("/dashboard", "");
  const allowed = menu.some(([href]) => href === sub);

  return (
    <div className="gap-6 md:flex">
      <aside className="mb-4 md:w-48 md:shrink-0">
        <p className="mb-2 text-xs font-semibold uppercase text-gray-400">{user.role}: {user.name}</p>
        <nav className="flex flex-wrap gap-1 md:flex-col">
          {menu.map(([href, label]) => (
            <Link key={label} href={`/dashboard${href}`}
              className={`rounded-lg px-3 py-2 text-sm font-medium ${sub === href ? "bg-green-600 text-white" : "hover:bg-green-50"}`}>
              {label}
            </Link>
          ))}
        </nav>
      </aside>
      <section className="min-w-0 flex-1">
        {allowed ? children : <p className="card">You do not have access to this page.</p>}
      </section>
    </div>
  );
}
