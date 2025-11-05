import {notFound} from "next/navigation";
import type { Metadata } from "next";
import {posts} from "@/lib/posts";

type Params = { slug: string };

//metadata động theo bài
export async function generateMetadata({params}: { params: Promise<Params> }): Promise<Metadata> {
    const {slug} = await params;
    const post = posts.find((p) => p.slug === slug);
    
    if (!post) return { title: "Post Not Found - My Next App", description: "The requested post was not found." };
    return {
        title: `${post.title} | My Next App`,
        description: post.excerpt,
        alternates: { canonical: `/blog/${post.slug}` },
        openGraph: {
            title: post.title,
            description: post.excerpt,
            type: "article",
            publishedTime: post.date,
        },
        twitter: {
            title: post.title,
            description: post.excerpt
        },
    };
}

export default async function PostPage({params}: { params: Promise<Params> }) {
    const {slug} = await params;
    const post = posts.find((p) => p.slug === slug);
    if (!post) return notFound();
    return (
        <article className ="prose prose-invert max-w-none">
            <h1 className="text-3xl font-bold mb-4">{post.title}</h1>
            <p className="text-sm text-slate-500 mb-6">{new Date(post.date).toDateString()}</p>
            <div>{post.content}</div>
        </article>
    );
}