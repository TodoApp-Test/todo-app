import { NextResponse } from 'next/server';
import { findUser, saveUser } from '@/lib/users.module';

export async function POST(request: Request) {
    const { username, password } = await request.json();

    if (!username || !password)
        return NextResponse.json({ message: 'Thiếu thông tin' }, { status: 400 });

    if (findUser(username))
        return NextResponse.json({ message: 'Tài khoản đã tồn tại' }, { status: 400 });

    saveUser({ username, password });
    return NextResponse.json({ message: 'Đăng ký thành công!' });
}
