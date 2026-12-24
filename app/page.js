import Link from "next/link";

const steps = [
  ["🤖", "Identify", "Upload a photo and AI suggests the waste category."],
  ["📖", "Sort", "Follow simple instructions to separate it."],
  ["🚛", "Book and pay", "Choose a pickup slot and pay online."],
  ["📍", "Track", "Follow the status until it is collected."],
];

export default function Home() {
  return (
    <>
      <section className="rounded-3xl bg-green-50 px-6 py-14 text-center">
        <h1 className="text-3xl font-extrabold sm:text-5xl">Sort smart. Recycle more.</h1>
        <p className="mx-auto mt-4 max-w-xl text-gray-600">
          SortNTrack helps households sort waste and book a pickup for recyclables.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href="/services" className="btn">Book a pickup</Link>
          <Link href="/dashboard/classify" className="btn-light">Classify my waste</Link>
        </div>
      </section>
      <section className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map(([icon, title, text]) => (
          <div key={title} className="card">
            <p className="text-3xl">{icon}</p>
            <h2 className="mt-3 font-bold">{title}</h2>
            <p className="mt-1 text-sm text-gray-500">{text}</p>
          </div>
        ))}
      </section>
    </>
  );
}
