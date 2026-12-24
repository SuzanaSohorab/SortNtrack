"use client";
import Link from "next/link";
import { useState } from "react";
import { useFetch } from "@/lib/useFetch";
import { CATEGORIES } from "@/lib/constants";
import { Empty, ErrorBox, Loading } from "@/components/ui";

export default function Services() {
  const [query, setQuery] = useState({ search: "", category: "", sort: "newest", page: 1 });
  // The server does the search, filter, sort and pagination
  const { data, error, loading } = useFetch(`/services?${new URLSearchParams(query)}`);

  // Any new filter starts again from page 1
  const change = (key) => (e) => setQuery({ ...query, [key]: e.target.value, page: 1 });

  return (
    <>
      <h1 className="mb-4 text-2xl font-bold">Pickup Services</h1>
      <div className="mb-5 grid gap-3 sm:grid-cols-3">
        <input className="input" placeholder="Search..." maxLength={50} value={query.search} onChange={change("search")} />
        <select className="input" value={query.category} onChange={change("category")} aria-label="Category">
          <option value="">All categories</option>
          {Object.entries(CATEGORIES).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
        </select>
        <select className="input" value={query.sort} onChange={change("sort")} aria-label="Sort">
          <option value="newest">Newest</option>
          <option value="price_asc">Price: low to high</option>
          <option value="price_desc">Price: high to low</option>
          <option value="title">Name</option>
        </select>
      </div>

      <ErrorBox message={error} />
      {loading && <Loading />}
      {!loading && data?.items.length === 0 && <Empty text="No service matches your search." />}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {!loading && data?.items.map((s) => (
          <div key={s._id} className="card flex flex-col">
            <p className="text-xs font-semibold text-green-700">{CATEGORIES[s.category]}</p>
            <h2 className="mt-1 font-bold">{s.title}</h2>
            <p className="mt-1 flex-1 text-sm text-gray-500">{s.description}</p>
            <div className="mt-4 flex items-center justify-between">
              <strong>৳{s.price}</strong>
              <Link href={`/services/${s._id}`} className="btn">Details</Link>
            </div>
          </div>
        ))}
      </div>

      {data?.pages > 1 && (
        <div className="mt-6 flex items-center justify-center gap-3">
          <button className="btn-light" disabled={query.page <= 1} onClick={() => setQuery({ ...query, page: query.page - 1 })}>Previous</button>
          <span className="text-sm">Page {query.page} of {data.pages}</span>
          <button className="btn-light" disabled={query.page >= data.pages} onClick={() => setQuery({ ...query, page: query.page + 1 })}>Next</button>
        </div>
      )}
    </>
  );
}
