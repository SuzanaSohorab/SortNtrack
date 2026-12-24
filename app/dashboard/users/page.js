"use client";
import { useState } from "react";
import { api } from "@/lib/api";
import { useFetch } from "@/lib/useFetch";
import { useAuth } from "@/components/AuthProvider";
import { ErrorBox, Loading, Table } from "@/components/ui";

export default function Users() {
  const { user: me } = useAuth();
  const { data, error, loading, reload } = useFetch("/admin/users");
  const [message, setMessage] = useState("");

  async function update(id, body) {
    setMessage("");
    try {
      await api(`/admin/users/${id}`, { method: "PATCH", body });
      reload();
    } catch (e) {
      setMessage(e.message);
    }
  }

  return (
    <>
      <h1 className="mb-4 text-2xl font-bold">Users</h1>
      <ErrorBox message={error || message} />
      {loading && !data && <Loading />}
      {data && (
        <Table head={["Name", "Email", "Role", "Status"]}>
          {data.map((u) => (
            <tr key={u._id}>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>
                <select className="input" value={u.role} disabled={u._id === me.id} onChange={(e) => update(u._id, { role: e.target.value })}>
                  <option value="resident">resident</option>
                  <option value="collector">collector</option>
                  <option value="admin">admin</option>
                </select>
              </td>
              <td>
                <button className="btn-light" disabled={u._id === me.id} onClick={() => update(u._id, { isBlocked: !u.isBlocked })}>
                  {u.isBlocked ? "Unblock" : "Block"}
                </button>
              </td>
            </tr>
          ))}
        </Table>
      )}
    </>
  );
}
