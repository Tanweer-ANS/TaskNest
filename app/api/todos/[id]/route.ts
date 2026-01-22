import { NextRequest, NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import Todo from "@/models/Todo";
import { verifyToken } from "@/lib/auth";

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await dbConnect();

    const auth = req.headers.get("authorization");
    const token = auth?.split(" ")[1];
    const decoded = verifyToken(token || "") as any;

    const body = await req.json();
    const { id } = await params;

    const todo = await Todo.findOneAndUpdate(
      { _id: id, userId: decoded.userId },
      body,
      { new: true }
    );

    return NextResponse.json(todo);
  } catch {
    return NextResponse.json(
      { error: "Update failed" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await dbConnect();

    const auth = req.headers.get("authorization");
    const token = auth?.split(" ")[1];
    const decoded = verifyToken(token || "") as any;

    const { id } = await params;

    await Todo.findOneAndDelete({
      _id: id,
      userId: decoded.userId,
    });

    return NextResponse.json({ message: "Todo deleted" });
  } catch {
    return NextResponse.json(
      { error: "Delete failed" },
      { status: 500 }
    );
  }
}