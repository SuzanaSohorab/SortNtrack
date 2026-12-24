"use client";
import { useFetch } from "@/lib/useFetch";
import { Empty, ErrorBox, Loading, Table } from "@/components/ui";

export default function Payments() {
  const { data, error, loading } = useFetch("/admin/payments");

  return (
    <>
      <h1 className="mb-4 text-2xl font-bold">Payments</h1>
      <ErrorBox message={error} />
      {loading && <Loading />}
      {data?.length === 0 && <Empty />}
      {data?.length > 0 && (
        <Table head={["Resident", "Transaction", "Amount", "Status", "Date"]}>
          {data.map((p) => (
            <tr key={p._id}>
              <td>{p.resident?.name}</td>
              <td className="font-mono text-xs">{p.tranId}</td>
              <td>৳{p.amount}</td>
              <td>{p.status}</td>
              <td>{new Date(p.createdAt).toLocaleString()}</td>
            </tr>
          ))}
        </Table>
      )}
    </>
  );
}
