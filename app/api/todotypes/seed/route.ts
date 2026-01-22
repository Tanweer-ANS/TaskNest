import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import TodoType from "@/models/TodoType";
import { verifyToken } from "@/lib/auth";

const DEFAULT_TYPES = [
    { name: "Work", color: "#191b85" },
  { name: "Personal", color: "#11321d" },
  { name: "Study", color: "#744b03" },
];

export async function POST(req: Request) {
    try {
        await dbConnect();

        const authHeader = req.headers.get("authorization");
        const token = authHeader?.split(" ")[1];
        const decoder = verifyToken(token || "") as any;

        if (!decoder) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

        }
        const existing = await TodoType.find({
            userId: decoder.userId
        });

        if(existing.length > 0){
            return NextResponse.json({ message: "Todo types already seeded" });
        }

        const types = DEFAULT_TYPES.map((type) => ({
            ...type,
            userId: decoder.userId,
        }));

        await TodoType.insertMany(types);

        return NextResponse.json({ message: "Default todo types seeded successfully" });
    } catch (error) {
        return NextResponse.json({ error: "Failed to seed todo types" }, { status: 500 });
    }
}