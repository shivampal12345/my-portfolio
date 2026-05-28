import { SignJWT, jwtVerify } from 'jose';
import { NextRequest } from 'next/server';

const JWT_COOKIE_NAME = 'admin_jwt';
const JWT_EXPIRES_IN_SECONDS = 60 * 60 * 12;

function getJwtSecret() {
  const secret = process.env.ADMIN_JWT_SECRET;
  if (!secret) {
    throw new Error('ADMIN_JWT_SECRET is not configured');
  }
  return secret;
}

function getJwtKey() {
  return new TextEncoder().encode(getJwtSecret());
}

export async function createAdminJwt() {
  return new SignJWT({ role: 'admin' })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime(`${JWT_EXPIRES_IN_SECONDS}s`)
    .sign(getJwtKey());
}

export async function verifyAdminJwt(token: string) {
  try {
    const { payload } = await jwtVerify(token, getJwtKey(), {
      algorithms: ['HS256'],
    });
    return payload.role === 'admin';
  } catch {
    return false;
  }
}

export async function isAdminAuthorized(request: NextRequest) {
  const authHeader = request.headers.get('authorization');
  if (authHeader?.startsWith('Bearer ')) {
    const bearerToken = authHeader.slice(7);
    return verifyAdminJwt(bearerToken);
  }

  const cookieToken = request.cookies.get(JWT_COOKIE_NAME)?.value;
  if (!cookieToken) {
    return false;
  }

  return verifyAdminJwt(cookieToken);
}

export function getAdminJwtCookieName() {
  return JWT_COOKIE_NAME;
}

export function getAdminJwtCookieMaxAge() {
  return JWT_EXPIRES_IN_SECONDS;
}
