import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import { supabase } from "@/lib/supabaseClient";

export async function GET(request: Request) {
    const SECRET_KEY = process.env.JWT_SECRET;

    const authHeader = request.headers.get("Authorization");
    const token = authHeader?.split(" ")[1];

    if (!token) 
        return NextResponse.json({ error: "Chưa đăng nhập" }, { status: 401 });

    try {
        const payload = jwt.verify(token, SECRET_KEY!);
        
        const { data: userProfile, error } = await supabase
            .from("users")
            .select("id, username")
            .eq("id", (payload as any).user_id)
            .single();

        if (error || !userProfile) {
            return NextResponse.json({ error: "Người dùng không tồn tại" }, { status: 404 });
        }

        return NextResponse.json({ userProfile });
    } catch (error) {
        console.log(error);
    }
}