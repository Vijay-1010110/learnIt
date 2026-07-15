import { jwtVerify, SignJWT } from 'jose';
import { cookies } from 'next/headers';

const getJwtSecretKey = () => {
  const secret = process.env.JWT_SECRET || 'fallback_secret_for_dev';
  return secret;
};

export interface AuthPayload {
  userId: string;
  role: 'STUDENT' | 'INSTRUCTOR' | 'SUPER_ADMIN';
}

export const verifyAuth = async (token: string): Promise<AuthPayload> => {
  try {
    const verified = await jwtVerify(
      token,
      new TextEncoder().encode(getJwtSecretKey())
    );
    return verified.payload as unknown as AuthPayload;
  } catch (err) {
    throw new Error('Your token has expired or is invalid.');
  }
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const signAuth = async (payload: AuthPayload | any) => {
  const secret = new TextEncoder().encode(getJwtSecretKey());
  const alg = 'HS256';

  return new SignJWT(payload)
    .setProtectedHeader({ alg })
    .setIssuedAt()
    .setExpirationTime('7d')
    .sign(secret);
};

export const getUserSession = async (): Promise<AuthPayload | null> => {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get('auth_token')?.value;
    if (!token) return null;
    
    return await verifyAuth(token);
  } catch (err) {
    return null;
  }
};

export const isAdmin = async () => {
  const session = await getUserSession();
  return session?.role === 'INSTRUCTOR' || session?.role === 'SUPER_ADMIN';
};

export const isSuperAdmin = async () => {
  const session = await getUserSession();
  return session?.role === 'SUPER_ADMIN';
};
