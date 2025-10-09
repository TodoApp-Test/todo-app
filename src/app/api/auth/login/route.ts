import { supabase } from "@/lib/supabaseClient";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
    const SECRET_KEY = process.env.JWT_SECRET;

    try {
        const { username, password } = await request.json();

        const loginResponse = await supabase
            .from("users")
            .select("*")
            .eq("username", username)
            .single();

        if (loginResponse.error || !loginResponse.data)
            return NextResponse.json({ error: "sai tên đăng nhập hoặc ng dùng k tồn tại" }, { status: 400 });

        const user = loginResponse.data;

        const checkPassword: boolean = await bcrypt.compare(password, user.password);

        if (!checkPassword) 
            return NextResponse.json({ error: "mật khẩu k đúng" }, { status: 400 });

        const token = jwt.sign({ 
            user_id: user.id,
            username: user.username
        }, SECRET_KEY!, { "expiresIn": '1d' })

        return NextResponse.json({ result: token });
    } catch (err: any) {
        return NextResponse.json({ error: err.message }, { status: 500 });
    }
}