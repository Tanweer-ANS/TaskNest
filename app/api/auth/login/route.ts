import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import User from "@/models/User";
import bcrypt from "bcryptjs";
import  jwt from "jsonwebtoken";
import { log } from "console";

export async function POST(req: Request){
    try {
        await dbConnect();
        const { email, password } = await req.json();

        if(!email || !password) {
            return NextResponse.json(
                { error: "Email and password required" },
                { status: 400 }
            );
        }

        const user = await User.findOne({ email });
        if(!user) {
            return NextResponse.json(
                { error: "Invalid credentials" },
                { status: 401 }
            
            );
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if(!isMatch) {
            return NextResponse.json(
                { error: "Invalid credentials" },
                { status: 401 }
            );
        }

        const token = jwt.sign(
            { userId: user._id },
            process.env.JWT_SECRET as string,
            { expiresIn: "7d" }
        );
        
        return NextResponse.json({
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
            },
        });

    } catch (error) {
        console.error("Login error:", error);
        return NextResponse.json(
            { error: "Login failed", },
            { status: 500 }
        );
    }
}