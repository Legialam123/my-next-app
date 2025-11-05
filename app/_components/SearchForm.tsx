"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState, useEffect } from "react";

export default function SearchForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("query") ?? "");

  useEffect(() => { setQuery(searchParams.get("query") ?? ""); }, [searchParams]);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const page = 1;
    const qs = new URLSearchParams({page: String(page), query: query}).toString();
    router.push(`/blog?${qs}`);
  };

  return (
    <form onSubmit={onSubmit} className="flex gap-2 mb-4">
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search blog posts..."
        className="flex-1 rounded-md border p-2 text-white border-slate-700"
      />
      <button type="submit" className="rounded-md px-4 py-2 bg-sky-500 hover:bg-sky-700">
        Search
      </button>
    </form>
  );
}



