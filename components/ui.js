export const Loading = () => <p className="py-10 text-center text-gray-400">Loading...</p>;

export const ErrorBox = ({ message }) =>
  message ? <p role="alert" className="my-3 rounded-lg bg-red-50 p-3 text-sm text-red-700">{message}</p> : null;

export const Empty = ({ text = "Nothing here yet." }) => <p className="card text-center text-gray-400">{text}</p>;

const colors = {
  Pending: "bg-yellow-100 text-yellow-700",
  Paid: "bg-blue-100 text-blue-700",
  Approved: "bg-purple-100 text-purple-700",
  Completed: "bg-green-100 text-green-700",
  Cancelled: "bg-gray-200 text-gray-600",
};

export const Badge = ({ text }) => (
  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${colors[text] || "bg-gray-100 text-gray-600"}`}>{text}</span>
);

export const Table = ({ head, children }) => (
  <div className="overflow-x-auto rounded-2xl border border-gray-100 bg-white">
    <table className="w-full min-w-[640px] text-left text-sm [&_td]:p-3 [&_th]:p-3 [&_tr]:border-t [&_tr]:border-gray-100">
      <thead className="bg-gray-50 text-gray-500">
        <tr>{head.map((h) => <th key={h}>{h}</th>)}</tr>
      </thead>
      <tbody>{children}</tbody>
    </table>
  </div>
);
