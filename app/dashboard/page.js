"use client";
import { useFetch } from "@/lib/useFetch";
import { useAuth } from "@/components/AuthProvider";
import { Empty, ErrorBox, Loading } from "@/components/ui";

const Stat = ({ label, value }) => (
  <div className="card">
    <p className="text-sm text-gray-500">{label}</p>
    <p className="text-3xl font-bold">{value}</p>
  </div>
);

export default function Overview() {
  const { user } = useAuth();
  const { data, error, loading } = useFetch("/stats");

  if (loading) return <Loading />;
  if (error) return <ErrorBox message={error} />;

  const total = data.byStatus.reduce((sum, s) => sum + s.count, 0);
  const max = Math.max(1, ...data.byStatus.map((s) => s.count));

  return (
    <>
      <h1 className="mb-4 text-2xl font-bold">Welcome, {user.name}</h1>
      <div className="grid gap-4 sm:grid-cols-3">
        <Stat label={user.role === "collector" ? "My jobs" : "Total bookings"} value={total} />
        {user.role === "admin" && <Stat label="Users" value={data.users} />}
        {user.role === "admin" && <Stat label="Revenue (BDT)" value={data.revenue} />}
        {user.role === "collector" && <Stat label="Jobs waiting" value={data.available} />}
      </div>

      <h2 className="mb-2 mt-6 font-bold">Bookings by status</h2>
      {data.byStatus.length === 0 ? <Empty /> : (
        <div className="card space-y-2">
          {data.byStatus.map((s) => (
            <div key={s.status} className="flex items-center gap-3 text-sm">
              <span className="w-24">{s.status}</span>
              <div className="h-4 flex-1 rounded bg-gray-100">
                <div className="h-4 rounded bg-green-500" style={{ width: `${(s.count / max) * 100}%` }} />
              </div>
              <span className="w-8 text-right">{s.count}</span>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
