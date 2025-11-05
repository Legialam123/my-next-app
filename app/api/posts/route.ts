import { NextResponse } from "next/server";

const posts = [
  { id: 1, title: "First Post", body: "This is the body of the first post." },
  { id: 2, title: "Second Post", body: "This is the body of the second post." },
  { id: 3, title: "Third Post", body: "This is the body of the third post." }
];

//Get API lấy danh sách bài viết
export async function GET() {
    return NextResponse.json(posts);
}

export async function POST(req: Request) {
    const data = await req.json();
    const newPost = {
        id: posts.length + 1,
        title: data.title,
        body: data.body
    };
    posts.push(newPost);
    return NextResponse.json(newPost, { status: 201 });
}