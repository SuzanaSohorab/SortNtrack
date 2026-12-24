"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { useFetch } from "@/lib/useFetch";
import { useAuth } from "@/components/AuthProvider";
import BookingFields from "@/components/BookingFields";
import { Badge, Empty, ErrorBox, Loading } from "@/components/ui";

export default function Bookings() {
  const { user } = useAuth();
  const { data, error, loading, reload } = useFetch("/bookings");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [editing, setEditing] = useState(null);
  const [payment, setPayment] = useState("");

  // SSLCommerz sends the user back with ?payment=success or failed
  useEffect(() => {
    setPayment(new URLSearchParams(window.location.search).get("payment") || "");
  }, []);

  async function run(path, method, body) {
    setMessage("");
    setBusy(true);
    try {
      const result = await api(path, { method, body });
      setEditing(null);
      reload();
      return result;
    } catch (e) {
      setMessage(e.message);
    } finally {
      setBusy(false);
    }
  }

  async function pay(bookingId) {
    const result = await run("/payments/init", "POST", { bookingId });
    if (result?.url) window.location.href = result.url; // go to SSLCommerz
  }

  const save = (event, id) => {
    event.preventDefault();
    run(`/bookings/${id}`, "PATCH", Object.fromEntries(new FormData(event.target)));
  };

  const role = user.role;

  return (
    <>
      <h1 className="mb-4 text-2xl font-bold">{role === "collector" ? "Jobs" : "Bookings"}</h1>
      {payment === "success" && <p className="mb-3 rounded-lg bg-green-50 p-3 text-sm text-green-700">Payment successful.</p>}
      {payment === "failed" && <ErrorBox message="Payment was not completed." />}
      <ErrorBox message={error || message} />
      {loading && <Loading />}
      {data?.length === 0 && (
        <Empty text={role === "resident" ? "You have no bookings yet." : "No bookings to show."} />
      )}
      {data?.length === 0 && role === "resident" && <Link href="/services" className="btn mt-3 inline-block">Book a pickup</Link>}

      <div className="space-y-3">
        {data?.map((b) => (
          <div key={b._id} className="card">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-bold">{b.service?.title || "Removed service"}</h2>
              <Badge text={b.status} />
            </div>
            <p className="mt-1 text-sm text-gray-600">{b.date}, {b.slot} · {b.address}</p>
            <p className="text-sm text-gray-500">
              ৳{b.amount} · payment: {b.paymentStatus}
              {role !== "resident" && ` · ${b.resident?.name}, ${b.phone}`}
              {b.collector && ` · collector: ${b.collector.name}`}
            </p>

            <div className="mt-3 flex flex-wrap gap-2">
              {role === "resident" && b.status === "Pending" && (
                <>
                  <button className="btn" disabled={busy} onClick={() => pay(b._id)}>Pay now</button>
                  <button className="btn-light" onClick={() => setEditing(b._id)}>Edit</button>
                </>
              )}
              {role === "resident" && ["Pending", "Paid"].includes(b.status) && (
                <button className="btn-light" disabled={busy} onClick={() => confirm("Cancel this booking?") && run(`/bookings/${b._id}/cancel`, "PATCH")}>Cancel</button>
              )}
              {role === "resident" && b.paymentStatus === "unpaid" && (
                <button className="btn-light text-red-600" disabled={busy} onClick={() => confirm("Delete this booking?") && run(`/bookings/${b._id}`, "DELETE")}>Delete</button>
              )}
              {role === "collector" && b.status === "Paid" && (
                <button className="btn" disabled={busy} onClick={() => run(`/bookings/${b._id}/accept`, "PATCH")}>Accept job</button>
              )}
              {role === "collector" && b.status === "Approved" && (
                <button className="btn" disabled={busy} onClick={() => run(`/bookings/${b._id}/complete`, "PATCH")}>Mark completed</button>
              )}
            </div>

            {editing === b._id && (
              <form onSubmit={(e) => save(e, b._id)} className="mt-3 grid gap-2 sm:grid-cols-2">
                <BookingFields values={b} />
                <button className="btn" disabled={busy}>Save</button>
                <button type="button" className="btn-light" onClick={() => setEditing(null)}>Close</button>
              </form>
            )}
          </div>
        ))}
      </div>
    </>
  );
}
