import { NextResponse } from "next/server";
const users = [
  { id: 1, name: "Alice", email: "legialam95@gmail.com" },
    { id: 2, name: "Bob", email: "abc@gmail.com" }
];

export async function GET(req: Request, { params }: { params: Promise<{ id: string }>  }) {
    const {id}  = await params;
    const userId = parseInt(id);
    const user =  users.find(u => u.id === userId);
    if (user) {
        return NextResponse.json(user);
    } else {
        return NextResponse.json({ message: "User not found" }, { status: 404 });
    }
}

export async function PUT(req: Request, { params }: { params: Promise<{ id: string }>  }) {
    const {id}  = await params;
    const userId = parseInt(id);
    const data = await req.json();
    const userIndex = users.findIndex(u => u.id === userId);
    if (userIndex !== -1) {
        const updatedUser = {
            ...users[userIndex],
            ...data
        };
        users[userIndex] = updatedUser;
        return NextResponse.json(updatedUser);
    } else {
        return NextResponse.json({ message: "User not found" }, { status: 404 });
    }
}