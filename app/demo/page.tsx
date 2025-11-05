//export const revalidate = 10;

import { cache } from "react";

async function getPosts() {
  console.log("🔄 Fetching data from API @", new Date().toISOString());
  const res = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=5", { cache: "no-cache" });
  return res.json();
}

export default async function DemoPage() {
    const posts = await getPosts();
    return (
        <section className ="space-y-6">
            <h1 className ="text-2xl font-bold">Demo Server-Fetched Posts (ISR 10s)</h1>
            <ul className ="space-y-3">
                {posts.map((p: any) => (
                    <li key={p.id} className ="border border-slate-700 rounded p-4">
                        <h2 className ="text-lg font-medium">{p.title}</h2>
                        <p className ="text-slate-400">{p.body}</p>
                    </li>
                ))}
            </ul>
            <p className ="text-slate-500 text-sm">Trang này được render trên server và cache lại 10 giây</p>
        </section>
    );
}
