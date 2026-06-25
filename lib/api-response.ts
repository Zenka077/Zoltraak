import { NextResponse } from 'next/server';

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  pagination?: {
    total: number;
    limit: number;
    offset: number;
    hasMore: boolean;
  };
}

export function successResponse<T>(
  data: T,
  statusCode: number = 200,
  pagination?: any
): NextResponse<ApiResponse<T>> {
  const response: ApiResponse<T> = {
    success: true,
    data,
    ...(pagination && { pagination }),
  };
  return NextResponse.json(response, { status: statusCode });
}

export function errorResponse(
  message: string,
  statusCode: number = 500
): NextResponse<ApiResponse<null>> {
  const response: ApiResponse<null> = {
    success: false,
    error: message,
  };
  return NextResponse.json(response, { status: statusCode });
}

export function badRequest(message: string = 'Bad request') {
  return errorResponse(message, 400);
}

export function unauthorized(message: string = 'Unauthorized') {
  return errorResponse(message, 401);
}

export function forbidden(message: string = 'Forbidden') {
  return errorResponse(message, 403);
}

export function notFound(message: string = 'Not found') {
  return errorResponse(message, 404);
}

export function conflict(message: string = 'Conflict') {
  return errorResponse(message, 409);
}

export function serverError(message: string = 'Internal server error') {
  return errorResponse(message, 500);
}
