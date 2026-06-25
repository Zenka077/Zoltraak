import { NextRequest, NextResponse } from 'next/server';
import { verifyToken } from './auth';
import { db } from './db';

export async function checkAdminAccess(request: NextRequest) {
  try {
    const token = request.cookies.get('authToken')?.value;

    if (!token) {
      return {
        isAdmin: false,
        user: null,
        error: 'No authentication token',
      };
    }

    const decoded = verifyToken(token);
    if (!decoded || typeof decoded === 'string') {
      return {
        isAdmin: false,
        user: null,
        error: 'Invalid token',
      };
    }

    const user = await db.user.findUnique({
      where: { id: decoded.id },
      select: { id: true, username: true, email: true, role: true },
    });

    if (!user) {
      return {
        isAdmin: false,
        user: null,
        error: 'User not found',
      };
    }

    const isAdmin = user.role === 'ADMIN' || user.role === 'MODERATOR';

    return {
      isAdmin,
      user,
      error: null,
    };
  } catch (error) {
    return {
      isAdmin: false,
      user: null,
      error: 'Authentication failed',
    };
  }
}

export function adminResponse(status: number, data: any) {
  return NextResponse.json(data, { status });
}

export function unauthorized() {
  return NextResponse.json(
    { success: false, error: 'Unauthorized access' },
    { status: 403 }
  );
}

export function forbiddenAdmin() {
  return NextResponse.json(
    { success: false, error: 'Admin access required' },
    { status: 403 }
  );
}
