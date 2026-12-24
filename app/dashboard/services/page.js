"use client";
import { useState } from "react";
import { api } from "@/lib/api";
import { useFetch } from "@/lib/useFetch";
import { CATEGORIES } from "@/lib/constants";
import { Empty, ErrorBox, Loading, Table } from "@/components/ui";

// Admin: create, read, update and delete services
export default function ManageServices() {
  const [page, setPage] = useState(1);
  const { data, error, loading, reload } = useFetch(`/services?limit=10&page=${page}`);
  const [editing, setEditing] = useState(null);
  const [message, setMessage] = useState("");

  async function run(path, method, body) {
    setMessage("");
    try {
      await api(path, { method, body });
      setEditing(null);
      reload();
      return true;
    } catch (e) {
      setMessage(e.message);
    }
  }

  async function save(event) {
    event.preventDefault();
    const form = event.target;
    const body = Object.fromEntries(new FormData(form));
    body.price = Number(body.price);
    const ok = editing ? await run(`/services/${editing._id}`, "PATCH", body) : await run("/services", "POST", body);
    if (ok) form.reset();
  }

  return (
    <>
      <h1 className="mb-4 text-2xl font-bold">Services</h1>
      {/* key makes the form reload its values when we pick another service */}
      <form key={editing?._id || "new"} onSubmit={save} className="card mb-4 grid gap-2 sm:grid-cols-2">
        <input className="input" name="title" placeholder="Title" minLength={3} maxLength={80} defaultValue={editing?.title} required />
        <select className="input" name="category" defaultValue={editing?.category || "plastic"}>
          {Object.entries(CATEGORIES).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
        </select>
        <input className="input" name="price" type="number" placeholder="Price (BDT)" min={10} max={10000} defaultValue={editing?.price} required />
        <input className="input" name="description" placeholder="Description" minLength={10} maxLength={500} defaultValue={editing?.description} required />
        <button className="btn">{editing ? "Update" : "Add service"}</button>
        {editing && <button type="button" className="btn-light" onClick={() => setEditing(null)}>Cancel</button>}
      </form>

      <ErrorBox message={error || message} />
      {loading && !data && <Loading />}
      {data?.items.length === 0 && <Empty />}
      {data?.items.length > 0 && (
        <Table head={["Title", "Category", "Price", "Actions"]}>
          {data.items.map((s) => (
            <tr key={s._id}>
              <td>{s.title}</td>
              <td>{CATEGORIES[s.category]}</td>
              <td>৳{s.price}</td>
              <td className="space-x-2">
                <button className="btn-light" onClick={() => setEditing(s)}>Edit</button>
                <button className="btn-light text-red-600" onClick={() => confirm("Delete this service?") && run(`/services/${s._id}`, "DELETE")}>Delete</button>
              </td>
            </tr>
          ))}
        </Table>
      )}
      <div className="mt-3 flex gap-2">
        <button className="btn-light" disabled={page <= 1} onClick={() => setPage(page - 1)}>Previous</button>
        <button className="btn-light" disabled={!data || page >= data.pages} onClick={() => setPage(page + 1)}>Next</button>
      </div>
    </>
  );
}
