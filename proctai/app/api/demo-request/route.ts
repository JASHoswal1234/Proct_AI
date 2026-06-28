import { NextRequest, NextResponse } from 'next/server';
import { DemoRequestSchema } from '@/lib/validations';
import { successResponse, errorResponse } from '@/lib/responses';
import { isSpam } from '@/lib/spam-protection';
import { checkRateLimit, getClientIp } from '@/lib/rate-limit';
import { sendDemoTeamNotification, sendDemoUserAcknowledgment } from '@/lib/email';
import { appendDemoToSheet } from '@/lib/sheets';
import { randomUUID } from 'crypto';

/**
 * POST /api/demo-request
 * Handle demo request submissions
 */
export async function POST(request: NextRequest): Promise<NextResponse> {
  const requestId = randomUUID();
  const timestamp = new Date().toISOString();
  
  console.log(`[${requestId}] [${timestamp}] Demo request submission received`);
  
  try {
    // Parse request body
    const body = await request.json();
    
    // Check honeypot for spam
    if (isSpam(body._honeypot)) {
      console.warn(
        `[${requestId}] [${new Date().toISOString()}] Spam detected via honeypot field`,
        {
          correlationId: requestId,
          timestamp: new Date().toISOString(),
          reason: 'honeypot_triggered',
        }
      );
      return errorResponse('Invalid submission', 400);
    }
    
    // Validate request data
    const validationResult = DemoRequestSchema.safeParse(body);
    if (!validationResult.success) {
      const validationErrors = validationResult.error.errors.map(err => ({
        field: err.path.join('.'),
        message: err.message,
        code: err.code,
      }));
      
      console.warn(
        `[${requestId}] [${new Date().toISOString()}] Validation failed`,
        {
          correlationId: requestId,
          timestamp: new Date().toISOString(),
          errors: validationErrors,
          fieldCount: Object.keys(body).length,
        }
      );
      
      return errorResponse(
        'Validation failed',
        400,
        validationResult.error.errors
      );
    }
    
    const data = validationResult.data;
    
    // Check rate limit
    const clientIp = getClientIp(request.headers);
    const rateLimitResult = checkRateLimit(clientIp);
    
    if (!rateLimitResult.success) {
      console.warn(
        `[${requestId}] [${new Date().toISOString()}] Rate limit exceeded`,
        {
          correlationId: requestId,
          timestamp: new Date().toISOString(),
          ip: clientIp,
          endpoint: '/api/demo-request',
        }
      );
      return errorResponse('Too many requests. Please try again later.', 429);
    }
    
    console.log(
      `[${requestId}] [${new Date().toISOString()}] Processing demo request`,
      {
        correlationId: requestId,
        timestamp: new Date().toISOString(),
        email: data.email,
        institution: data.institution,
        preferredDate: data.preferredDate,
        ip: clientIp,
        remainingRequests: rateLimitResult.remaining,
      }
    );
    
    // Send emails in parallel (non-blocking)
    Promise.all([
      sendDemoTeamNotification(data, requestId),
      sendDemoUserAcknowledgment(data, requestId),
    ]).catch((error) => {
      console.error(
        `[${requestId}] [${new Date().toISOString()}] Email sending failed (non-blocking)`,
        {
          correlationId: requestId,
          timestamp: new Date().toISOString(),
          email: data.email,
          error: error instanceof Error ? error.message : String(error),
          // Note: Full error details logged in email service, not exposing sensitive data
        }
      );
    });
    
    // Append to Google Sheets (non-blocking)
    appendDemoToSheet(data, requestId).catch((error) => {
      console.error(
        `[${requestId}] [${new Date().toISOString()}] Sheets append failed (non-blocking)`,
        {
          correlationId: requestId,
          timestamp: new Date().toISOString(),
          email: data.email,
          error: error instanceof Error ? error.message : String(error),
          // Note: Full error details logged in sheets service, credentials excluded
        }
      );
    });
    
    console.log(
      `[${requestId}] [${new Date().toISOString()}] Demo request submission successful`,
      {
        correlationId: requestId,
        timestamp: new Date().toISOString(),
        email: data.email,
      }
    );
    
    // Return success response immediately
    return successResponse('Demo request submitted');
    
  } catch (error) {
    console.error(
      `[${requestId}] [${new Date().toISOString()}] Unexpected error in demo request`,
      {
        correlationId: requestId,
        timestamp: new Date().toISOString(),
        error: error instanceof Error ? error.message : String(error),
        stack: error instanceof Error ? error.stack : undefined,
      }
    );
    return errorResponse('Server configuration error', 500);
  }
}
