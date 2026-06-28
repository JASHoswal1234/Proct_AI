import { NextRequest, NextResponse } from 'next/server';
import { ContactFormSchema } from '@/lib/validations';
import { successResponse, errorResponse } from '@/lib/responses';
import { isSpam } from '@/lib/spam-protection';
import { checkRateLimit, getClientIp } from '@/lib/rate-limit';
import { sendContactTeamNotification, sendContactUserAcknowledgment } from '@/lib/email';
import { appendContactToSheet } from '@/lib/sheets';
import { randomUUID } from 'crypto';

/**
 * POST /api/contact
 * Handle contact form submissions
 */
export async function POST(request: NextRequest): Promise<NextResponse> {
  const requestId = randomUUID();
  const timestamp = new Date().toISOString();
  
  console.log(`[${requestId}] [${timestamp}] Contact form submission received`);
  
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
    
    // Map frontend field names to backend field names if needed
    const mappedBody = {
      name: body.fullName || body.name,
      institution: body.institutionName || body.institution,
      designation: body.designation,
      email: body.email,
      phone: body.phone,
      studentCount: body.numberOfStudents || body.studentCount,
      message: body.currentExamMethod 
        ? `${body.message}\n\nCurrent Exam Method: ${body.currentExamMethod}` 
        : body.message,
      _honeypot: body._honeypot,
    };
    
    // Validate request data
    const validationResult = ContactFormSchema.safeParse(mappedBody);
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
          endpoint: '/api/contact',
        }
      );
      return errorResponse('Too many requests. Please try again later.', 429);
    }
    
    console.log(
      `[${requestId}] [${new Date().toISOString()}] Processing contact form`,
      {
        correlationId: requestId,
        timestamp: new Date().toISOString(),
        email: data.email,
        institution: data.institution,
        ip: clientIp,
        remainingRequests: rateLimitResult.remaining,
      }
    );
    
    // Send emails in parallel (non-blocking)
    Promise.all([
      sendContactTeamNotification(data, requestId),
      sendContactUserAcknowledgment(data, requestId),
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
    appendContactToSheet(data, requestId).catch((error) => {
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
      `[${requestId}] [${new Date().toISOString()}] Contact form submission successful`,
      {
        correlationId: requestId,
        timestamp: new Date().toISOString(),
        email: data.email,
      }
    );
    
    // Return success response immediately
    return successResponse('Inquiry submitted successfully');
    
  } catch (error) {
    console.error(
      `[${requestId}] [${new Date().toISOString()}] Unexpected error in contact form`,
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
