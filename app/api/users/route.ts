import { NextResponse } from "next/server";

const users = [
  { id: 1, name: "Alice", email: "legialam95@gmail.com" },
    { id: 2, name: "Bob", email: "abc@gmail.com" }
];

//Get API lấy danh sách người dùng
export async function GET() {
    return NextResponse.json(users);
}

export async function POST(req: Request) {
    const data = await req.json();
    const newUser = {
        id: users.length + 1,
        name: data.name,
        email: data.email
    };
    users.push(newUser);
    return NextResponse.json(newUser);
}