import Link from "next/link";

export default function NotFound() {
  return (
    <div className="py-20 text-center">
      <h1 className="text-3xl font-bold">Page not found</h1>
      <Link href="/" className="btn mt-4 inline-block">Go home</Link>
    </div>
  );
}
