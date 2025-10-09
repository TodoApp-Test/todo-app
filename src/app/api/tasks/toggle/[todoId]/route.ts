import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import { supabase } from "@/lib/supabaseClient";

export async function POST(request: Request, { params }: { params: { todoId: string } }) {
    const SECRET_KEY = process.env.JWT_SECRET;

    const authHeader = request.headers.get("Authorization");
    const token = authHeader?.split(" ")[1];

    const { todoId } = params;

    if (!token) 
        return NextResponse.json({ error: "Chưa đăng nhập" }, { status: 401 });

    try {
        const payload = jwt.verify(token, SECRET_KEY!);
        const userId = (payload as any).user_id;
        
        const body = await request.json();
        console.log(body);
        
        const { handle } = body;

        const { data, error } = await supabase
            .from("tasks")
            .update({ 
                done: handle
            })
            .eq("id", todoId)
            .eq("user_id", userId)
            .select();
        
        if (error) {
            console.log(error);
            
            return NextResponse.json({ error: error }, { status: 400 });
        }
        console.log(data);
        
        return NextResponse.json({ messsage: "update task thành công", task: data }, { status: 200 })
    } catch (error) {
        console.log(error);
        return NextResponse.json({ error: error }, { status: 400 });
    }
}