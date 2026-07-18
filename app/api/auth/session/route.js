import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function GET() {
    const cookieStore = await cookies();
    const token = cookieStore.get('token');

    if (token && token.value === 'abc') {
        return NextResponse.json({ user: { name: 'Альберт Кинг' } });
    }

    return NextResponse.json({ user: null });
}