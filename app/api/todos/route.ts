import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import Todo from "@/models/Todo";
import { verifyToken } from "@/lib/auth";

export async function GET(req: Request) {
  try {
    await dbConnect();

    const auth = req.headers.get("authorization");
    if (!auth) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const token = auth.split(" ")[1];
    const decoded = verifyToken(token) as any;

    const todos = await Todo.find({ userId: decoded.userId })
      .populate("typeId")
      .sort({ createdAt: -1 });

    return NextResponse.json(todos);
  } catch {
    return NextResponse.json(
      { error: "Failed to fetch todos" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    await dbConnect();

    const auth = req.headers.get("authorization");
    if (!auth) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const token = auth.split(" ")[1];
    const decoded = verifyToken(token) as any;

    const { title, todoTypeId } = await req.json();

    if (!title || !todoTypeId) {
      return NextResponse.json(
        { error: "Title and todoTypeId are required" },
        { status: 400 }
      );
    }

    const todo = await Todo.create({
      title,
      typeId: todoTypeId, // ✅ DB field
      userId: decoded.userId,
    });

    return NextResponse.json(todo, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: "Failed to create todo" },
      { status: 500 }
    );
  }
}

