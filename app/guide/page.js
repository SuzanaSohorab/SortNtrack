import { GUIDE } from "@/lib/constants";

export default function Guide() {
  return (
    <>
      <h1 className="mb-6 text-2xl font-bold">Sorting Guide</h1>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {GUIDE.map((item) => (
          <div key={item.name} className="card">
            <h2 className="font-bold">{item.icon} {item.name}</h2>
            <ul className="mt-2 list-disc pl-5 text-sm text-gray-600">
              {item.tips.map((tip) => <li key={tip}>{tip}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </>
  );
}
