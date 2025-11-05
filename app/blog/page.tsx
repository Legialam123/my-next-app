import Link from "next/link";
import { posts } from "@/lib/posts";  
import SearchForm from "../_components/SearchForm";

type Props = { searchParams: Promise<{ page?: string, query?: string }> };

export const revalidate = 60; // Revalidate every 60 seconds

export async function generateMetadata({ searchParams }: Props) {
    const sp = await searchParams;;
    const query = sp.query?.toLowerCase() || "";
    const title = query ? `Search results for "${query}"` : "Blog Posts";
    let canonical = "/blog";
    if( sp.page ){ 
        canonical += `?page=${sp.page}`;
    };
    return {
        title,
        description: "A list of blog posts",
        alternates: {
            canonical: canonical,
        },
        openGraph: {
            title,
            description: "A list of blog posts",
            type: "website",
        },
        twitter: {
            title,
            description: "A list of blog posts",
        },
    };
}

const PAGE_SIZE = 5;

export default async function BlogPage({ searchParams }: Props) {
    const {page : pageStr, query : queryStr} = await searchParams;    
    const page = parseInt(pageStr || "1", 10);
    const query = queryStr?.toLowerCase() || "";

    const res = await fetch(
    `https://jsonplaceholder.typicode.com/posts?_limit=${PAGE_SIZE}&_page=${page}`
  );
  if(!res.ok){
    throw new Error("Failed to fetch posts");
  }
  
  const total = Number(res.headers.get("x-total-count") ?? "0");
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  const posts = (await res.json()) as { id: number; title: string; body: string }[];

  const filteredPosts = query 
  ? posts.filter((p) => p.title.toLowerCase().includes(query)) 
  : posts;

  const hasPrev = page > 1;
  const hasNext = posts.length ===  PAGE_SIZE;

  const makeHref = (p: number) => {
    const qs = new URLSearchParams();
    qs.set("page", p.toString());
    if (query) qs.set("query", query);
    return `/blog?${qs.toString()}`;
  }
    return (
        <section className="space-y-6">
            <h1 className="text-2xl font-bold">Blog Posts</h1>
            <SearchForm />

            {filteredPosts.length === 0 ? (
                <p className="text-slate-500">No posts found.</p>
            ) : (
                <ul className ="space-y-3">
                    {filteredPosts.map((p) => (
                        <li key={p.id} className ="border border-slate-700 rounded p-4">
                            <h2 className ="text-lg font-medium">{p.title}</h2>
                            <p className ="text-slate-400">{p.body}</p>
                        </li>
                    ))}
                </ul>
            )}
        <div className="flex gap-3 mt-4">
            <Link
            href={hasPrev ? makeHref(page - 1) : "#"}
            aria-disabled={!hasPrev}
            className={`px-3 py-1 rounded ${
                hasPrev ? "bg-slate-700 hover:bg-slate-600" : "bg-slate-800 opacity-40 cursor-not-allowed"
            }`}
            >
            ← Prev
            </Link>
            <p className="text-slate-500 hover:underline px-3 py-1 rounded"> Page {page} of {totalPages} </p>
            <Link
            href={hasNext ? makeHref(page + 1) : "#"}
            aria-disabled={!hasNext}
            className={`px-3 py-1 rounded ${
                hasNext ? "bg-slate-700 hover:bg-slate-600" : "bg-slate-800 opacity-40 cursor-not-allowed"
            }`}
            >
            Next →
            </Link>
        </div>
        </section>
    );
}