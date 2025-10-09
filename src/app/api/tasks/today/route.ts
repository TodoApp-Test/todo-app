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
        const userId = (payload as any).user_id;

        const now = new Date();
        const today = new Date(now.setHours(0, 0, 0, 0));
        const tomorrow = new Date(today);
        tomorrow.setDate(today.getDate() + 1);

        const { data: tasks, error } = await supabase
            .from("tasks")
            .select("*")
            .eq("user_id", userId)
            .gt("deadline", today.toISOString())
            .lt("deadline", tomorrow.toISOString());

        if (error) 
            return NextResponse.json({ error: error.message }, { status: 500 });
        console.log(tasks);
        
        return NextResponse.json({ tasks });
    } catch (error) {
        console.log(error);
        return NextResponse.json({ error: error }, { status: 401 });
    }
}