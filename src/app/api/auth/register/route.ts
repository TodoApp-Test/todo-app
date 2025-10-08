import { supabase } from "@/lib/supabaseClient";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
    const SECRET_KEY = process.env.JWT_SECRET;

    try {
        const { username, password } = await request.json();

        const existingUser = await supabase
            .from("users")
            .select("*")
            .eq("username", username)
            .single();

        if (existingUser.data)
        return NextResponse.json({ error: "username đã tồn tại" }, { status: 400 });

        const hashedPassword = await bcrypt.hash(password, 10);

        const { data: newUser, error } = await supabase
            .from("users")
            .insert([{ username, password: hashedPassword }])
            .select()
            .single();

        if (error || !newUser)
        return NextResponse.json({ error: "đăng ký thất bại" }, { status: 500 });

        const token = jwt.sign(
            { id: newUser.id, username: newUser.username },
            SECRET_KEY!,
            { expiresIn: "1d" }
        );

        return NextResponse.json({ result: token, username: newUser.username, id: newUser.id });
    } catch (err: any) {
        return NextResponse.json({ error: err.message }, { status: 500 });
    }
}
