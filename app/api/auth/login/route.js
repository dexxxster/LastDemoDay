import { NextResponse } from "next/server";

export async function POST(request) {
    const { fullName, phone } = await request.json();
    const ok = fullName === 'Альберт Кинг' && phone === '+998888888888';

    if (!ok) {
        return NextResponse.json(
            { message: 'Неверное имя/фамилия или номер телефона' },
            { status: 401 }
        );
    }

    const response = NextResponse.json({ user: { name: 'Альберт Кинг' } });

    response.cookies.set('token', 'abc', {
        httpOnly: true,
        path: '/',
        maxAge: 60 * 60 * 24,
    });

    return response;
}