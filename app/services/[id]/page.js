"use client";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import { api } from "@/lib/api";
import { useFetch } from "@/lib/useFetch";
import { useAuth } from "@/components/AuthProvider";
import { CATEGORIES } from "@/lib/constants";
import BookingFields from "@/components/BookingFields";
import { ErrorBox, Loading } from "@/components/ui";

export default function ServiceDetails() {
  const { id } = useParams();
  const router = useRouter();
  const { user } = useAuth();
  const { data: service, error, loading } = useFetch(`/services/${id}`);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function book(event) {
    event.preventDefault();
    setMessage("");
    setBusy(true);
    try {
      const body = { ...Object.fromEntries(new FormData(event.target)), serviceId: id };
      await api("/bookings", { method: "POST", body });
      router.push("/dashboard/bookings"); // pay from there
    } catch (e) {
      setMessage(e.message);
      setBusy(false);
    }
  }

  if (loading) return <Loading />;
  if (error) return <ErrorBox message={error} />;

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="card">
        <p className="text-sm font-semibold text-green-700">{CATEGORIES[service.category]}</p>
        <h1 className="mt-1 text-2xl font-bold">{service.title}</h1>
        <p className="mt-3 text-gray-600">{service.description}</p>
        <p className="mt-4 text-2xl font-bold">৳{service.price}</p>
      </div>
      <div className="card">
        <h2 className="mb-3 font-bold">Book this pickup</h2>
        {!user && <Link className="btn" href={`/login?next=/services/${id}`}>Login to book</Link>}
        {user && user.role !== "resident" && <p className="text-sm text-gray-500">Only residents can book.</p>}
        {user?.role === "resident" && (
          <form onSubmit={book} className="space-y-3">
            <BookingFields />
            <ErrorBox message={message} />
            <button className="btn w-full" disabled={busy}>{busy ? "Booking..." : "Book and continue to payment"}</button>
          </form>
        )}
      </div>
    </div>
  );
}
