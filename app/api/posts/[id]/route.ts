import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Post from "@/models/Post";

const posts = [
  { id: 1, title: "Hello Next.js", content: "First post content" },
  { id: 2, title: "Node.js & MongoDB", content: "Backend made simple" },
];

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> } ) {
    const {id} = await params;
    const postId = parseInt(id, 10);
    const post = posts.find((p) => p.id === postId);
    if (!post) {
        return NextResponse.json({ error: "Post not found" }, { status: 404 });
    }
    return NextResponse.json(post);
}

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const postId = parseInt(id, 10);
    const postIndex = posts.findIndex((p) => p.id === postId);
    if (postIndex === -1) { 
        return NextResponse.json({ error: "Post not found" }, { status: 404 });
    }
    const data = await request.json();
    posts[postIndex] = { ...posts[postIndex], ...data };
    return NextResponse.json(posts[postIndex]);
    
}

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const postId = parseInt(id, 10);
    const postIndex = posts.findIndex((p) => p.id === postId);
    if (postIndex === -1) {
        return NextResponse.json({ error: "Post not found" }, { status: 404 });
    }
    const deletedPost = posts.splice(postIndex, 1);
    return NextResponse.json(deletedPost[0]);
}