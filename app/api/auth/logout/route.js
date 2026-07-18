import { NextResponse } from "next/server";

export async function POST() {
    const response = NextResponse.json({ message: 'Вы успешно вышли' });
    response.cookies.delete('token');
    return response;
}