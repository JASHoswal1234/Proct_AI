import { NextResponse } from 'next/server';

/**
 * Standard success response interface
 */
export interface SuccessResponse<T = unknown> {
  success: true;
  message: string;
  data?: T;
}

/**
 * Standard error response interface
 */
export interface ErrorResponse {
  success: false;
  error: string;
  details?: unknown;
}

/**
 * Create a standardized success response
 * @param message - Success message to return to client
 * @param data - Optional data payload
 * @returns NextResponse with standardized success format
 */
export function successResponse<T>(
  message: string,
  data?: T
): NextResponse<SuccessResponse<T>> {
  const response: SuccessResponse<T> = { success: true, message };
  if (data !== undefined) {
    response.data = data;
  }
  return NextResponse.json(response, { status: 200 });
}

/**
 * Create a standardized error response
 * @param error - Error message to return to client
 * @param status - HTTP status code
 * @param details - Optional additional error details
 * @returns NextResponse with standardized error format
 */
export function errorResponse(
  error: string,
  status: number,
  details?: unknown
): NextResponse<ErrorResponse> {
  const response: ErrorResponse = { success: false, error };
  if (details !== undefined) {
    response.details = details;
  }
  return NextResponse.json(response, { status });
}
