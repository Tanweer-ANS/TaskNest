import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import User from "@/models/User";
import bcrypt from "bcryptjs";

export async function POST(req: Request) {
    try {
        await dbConnect();
        const {name, email, password } = await req.json();

        if(!name || !email || !password) {
            return NextResponse.json({ error: "Please fill all the fields" }, { status: 400 });
        }

        const existingUser = await User.findOne({ email });
        if(existingUser) {
            return NextResponse.json(
                { error: "User already exists" },
                { status: 400 }
            );
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        await User.create({
            name,
            email,
            password: hashedPassword,
        });
        return NextResponse.json({ message: "User registered successfully" }, { status: 201 });

    } catch (error) {
        return NextResponse.json(
            { error: "Registration failed" },
            { status: 500 }
        );
    }
}