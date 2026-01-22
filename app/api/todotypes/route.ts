import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import TodoType from "@/models/TodoType";
import { verifyToken } from "@/lib/auth";

// GET all todo types for logged-in user
export async function GET(req: Request) {
  try {
    await dbConnect();

    const auth = req.headers.get("authorization");
    if (!auth) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const token = auth.split(" ")[1];
    const decoded = verifyToken(token) as any;

    const types = await TodoType.find({
      userId: decoded.userId,   // 🔴 THIS WAS THE MISSING PIECE
    }).sort({ createdAt: 1 });

    return NextResponse.json(types);
  } catch (error) {
    console.error("GET todotypes error:", error);
    return NextResponse.json(
      { error: "Failed to fetch todo types" },
      { status: 500 }
    );
  }
}

// CREATE new todo type
export async function POST(req: Request) {
  try {
    await dbConnect();

    const auth = req.headers.get("authorization");
    if (!auth) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const token = auth.split(" ")[1];
    const decoded = verifyToken(token) as any;

    const { name, color } = await req.json();

    if (!name || !color) {
      return NextResponse.json(
        { error: "Name and color required" },
        { status: 400 }
      );
    }

    const type = await TodoType.create({
      name,
      color,
      userId: decoded.userId,
    });

    return NextResponse.json(type);
  } catch (error) {
    console.error("POST todotypes error:", error);
    return NextResponse.json(
      { error: "Failed to create todo type" },
      { status: 500 }
    );
  }
}
