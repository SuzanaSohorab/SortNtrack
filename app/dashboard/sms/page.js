"use client";
import { useFetch } from "@/lib/useFetch";
import { Empty, ErrorBox, Loading, Table } from "@/components/ui";

export default function SmsLog() {
  const { data, error, loading } = useFetch("/admin/sms");

  return (
    <>
      <h1 className="mb-4 text-2xl font-bold">SMS Log</h1>
      <ErrorBox message={error} />
      {loading && <Loading />}
      {data?.length === 0 && <Empty />}
      {data?.length > 0 && (
        <Table head={["To", "Message", "Status"]}>
          {data.map((s) => (
            <tr key={s._id}>
              <td>{s.to}</td>
              <td>{s.message}</td>
              <td>{s.status}</td>
            </tr>
          ))}
        </Table>
      )}
    </>
  );
}
