import { NextRequest, NextResponse } from 'next/server';
import {
  createAdminJwt,
  getAdminJwtCookieMaxAge,
  getAdminJwtCookieName,
} from '@/lib/admin-auth';

export async function POST(request: NextRequest) {
  try {
    const { username, password } = await request.json();

    const adminUsername = process.env.ADMIN_USERNAME || 'admin';
    const adminPassword = process.env.ADMIN_PASSWORD;
    if (!adminPassword) {
      return NextResponse.json(
        { error: 'Admin password is not configured' },
        { status: 500 }
      );
    }

    if (username !== adminUsername || password !== adminPassword) {
      return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
    }

    const token = await createAdminJwt();
    const response = NextResponse.json({ message: 'Login successful' });
    response.cookies.set(getAdminJwtCookieName(), token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: getAdminJwtCookieMaxAge(),
    });

    return response;
  } catch (error) {
    console.error('Admin login error:', error);
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}
