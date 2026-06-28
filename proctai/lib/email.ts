import { Resend } from 'resend';
import type { ContactFormData, DemoRequestData } from './validations';

/**
 * Initialize Resend client
 */
let resendClient: Resend | null = null;

function getResendClient(): Resend {
  if (!resendClient) {
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      throw new Error('RESEND_API_KEY environment variable is not set');
    }
    resendClient = new Resend(apiKey);
  }
  return resendClient;
}

/**
 * Validate email configuration environment variables
 */
function validateEmailConfig(): void {
  if (!process.env.RESEND_API_KEY) {
    throw new Error('Missing RESEND_API_KEY environment variable');
  }
  if (!process.env.RESEND_FROM_EMAIL) {
    throw new Error('Missing RESEND_FROM_EMAIL environment variable');
  }
  if (!process.env.PROCTAI_EMAIL) {
    throw new Error('Missing PROCTAI_EMAIL environment variable');
  }
}

/**
 * Create HTML template for team notification - Contact Inquiry
 */
function createContactTeamEmailHtml(data: ContactFormData): string {
  return `
<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
    .header { background: #1a73e8; color: white; padding: 20px; border-radius: 5px 5px 0 0; }
    .content { background: #f9f9f9; padding: 20px; border: 1px solid #ddd; border-top: none; }
    .field { margin: 15px 0; }
    .label { font-weight: bold; color: #555; }
    .value { margin-top: 5px; }
    .footer { margin-top: 20px; padding: 15px; background: #f1f1f1; text-align: center; font-size: 12px; color: #666; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h2>New Contact Inquiry</h2>
    </div>
    <div class="content">
      <div class="field">
        <div class="label">Name:</div>
        <div class="value">${data.name}</div>
      </div>
      <div class="field">
        <div class="label">Institution:</div>
        <div class="value">${data.institution}</div>
      </div>
      <div class="field">
        <div class="label">Designation:</div>
        <div class="value">${data.designation}</div>
      </div>
      <div class="field">
        <div class="label">Email:</div>
        <div class="value">${data.email}</div>
      </div>
      <div class="field">
        <div class="label">Phone:</div>
        <div class="value">${data.phone}</div>
      </div>
      ${data.studentCount ? `
      <div class="field">
        <div class="label">Student Count:</div>
        <div class="value">${data.studentCount}</div>
      </div>
      ` : ''}
      <div class="field">
        <div class="label">Message:</div>
        <div class="value">${data.message}</div>
      </div>
      <div class="field">
        <div class="label">Timestamp:</div>
        <div class="value">${new Date().toLocaleString()}</div>
      </div>
    </div>
    <div class="footer">
      ProctAI Marketing Website - Automated Email
    </div>
  </div>
</body>
</html>
  `.trim();
}

/**
 * Create HTML template for team notification - Demo Request
 */
function createDemoTeamEmailHtml(data: DemoRequestData): string {
  return `
<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
    .header { background: #1a73e8; color: white; padding: 20px; border-radius: 5px 5px 0 0; }
    .content { background: #f9f9f9; padding: 20px; border: 1px solid #ddd; border-top: none; }
    .field { margin: 15px 0; }
    .label { font-weight: bold; color: #555; }
    .value { margin-top: 5px; }
    .footer { margin-top: 20px; padding: 15px; background: #f1f1f1; text-align: center; font-size: 12px; color: #666; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h2>New Demo Request</h2>
    </div>
    <div class="content">
      <div class="field">
        <div class="label">Name:</div>
        <div class="value">${data.name}</div>
      </div>
      <div class="field">
        <div class="label">Institution:</div>
        <div class="value">${data.institution}</div>
      </div>
      <div class="field">
        <div class="label">Email:</div>
        <div class="value">${data.email}</div>
      </div>
      <div class="field">
        <div class="label">Phone:</div>
        <div class="value">${data.phone}</div>
      </div>
      <div class="field">
        <div class="label">Preferred Date:</div>
        <div class="value">${new Date(data.preferredDate).toLocaleString()}</div>
      </div>
      <div class="field">
        <div class="label">Timestamp:</div>
        <div class="value">${new Date().toLocaleString()}</div>
      </div>
    </div>
    <div class="footer">
      ProctAI Marketing Website - Automated Email
    </div>
  </div>
</body>
</html>
  `.trim();
}

/**
 * Create HTML template for user acknowledgment - Contact
 */
function createContactUserEmailHtml(name: string): string {
  return `
<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
    .header { background: #1a73e8; color: white; padding: 30px; text-align: center; border-radius: 5px 5px 0 0; }
    .content { background: white; padding: 30px; border: 1px solid #ddd; border-top: none; }
    .footer { margin-top: 20px; padding: 20px; background: #f1f1f1; text-align: center; font-size: 12px; color: #666; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>Thank You for Contacting ProctAI</h1>
    </div>
    <div class="content">
      <p>Dear ${name},</p>
      <p>Thank you for reaching out to ProctAI. We have received your inquiry and our team will review your message carefully.</p>
      <p>We typically respond to inquiries within <strong>24-48 hours</strong>. One of our representatives will be in touch with you soon to discuss your assessment needs.</p>
      <p>In the meantime, feel free to explore more about our AI-powered proctoring platform at <a href="https://proctai.in">proctai.in</a>.</p>
      <p>Best regards,<br>The ProctAI Team</p>
    </div>
    <div class="footer">
      © ${new Date().getFullYear()} ProctAI. All rights reserved.
    </div>
  </div>
</body>
</html>
  `.trim();
}

/**
 * Create HTML template for user acknowledgment - Demo
 */
function createDemoUserEmailHtml(name: string, preferredDate: string): string {
  return `
<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
    .header { background: #1a73e8; color: white; padding: 30px; text-align: center; border-radius: 5px 5px 0 0; }
    .content { background: white; padding: 30px; border: 1px solid #ddd; border-top: none; }
    .footer { margin-top: 20px; padding: 20px; background: #f1f1f1; text-align: center; font-size: 12px; color: #666; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>Your ProctAI Demo Request</h1>
    </div>
    <div class="content">
      <p>Dear ${name},</p>
      <p>Thank you for your interest in scheduling a demo of ProctAI's AI-powered online assessment platform!</p>
      <p>We have received your demo request for <strong>${new Date(preferredDate).toLocaleString()}</strong>. Our team will contact you within <strong>24-48 hours</strong> to confirm the demo schedule and send you the meeting details.</p>
      <p>During the demo, we'll showcase:</p>
      <ul>
        <li>AI-powered proctoring capabilities</li>
        <li>Real-time monitoring and analytics</li>
        <li>Flexible assessment types</li>
        <li>Integration options for your institution</li>
      </ul>
      <p>If you have any questions before the demo, feel free to reply to this email.</p>
      <p>Best regards,<br>The ProctAI Team</p>
    </div>
    <div class="footer">
      © ${new Date().getFullYear()} ProctAI. All rights reserved.
    </div>
  </div>
</body>
</html>
  `.trim();
}

/**
 * Send email notification to ProctAI team for contact inquiry
 */
export async function sendContactTeamNotification(
  data: ContactFormData,
  correlationId?: string
): Promise<void> {
  const logPrefix = correlationId ? `[${correlationId}]` : '[Email]';
  
  try {
    validateEmailConfig();
    const resend = getResendClient();

    await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL!,
      to: process.env.PROCTAI_EMAIL!,
      subject: '[Website Lead] Contact Inquiry',
      html: createContactTeamEmailHtml(data),
    });

    console.log(
      `${logPrefix} [${new Date().toISOString()}] Contact team notification sent`,
      {
        correlationId,
        timestamp: new Date().toISOString(),
        recipientEmail: data.email,
        emailType: 'contact_team_notification',
      }
    );
  } catch (error) {
    console.error(
      `${logPrefix} [${new Date().toISOString()}] Failed to send contact team notification`,
      {
        correlationId,
        timestamp: new Date().toISOString(),
        recipientEmail: data.email,
        emailType: 'contact_team_notification',
        error: error instanceof Error ? error.message : String(error),
        // Note: Not logging API keys or full email content
      }
    );
    // Don't throw - email failure is non-critical
  }
}

/**
 * Send acknowledgment email to user for contact inquiry
 */
export async function sendContactUserAcknowledgment(
  data: ContactFormData,
  correlationId?: string
): Promise<void> {
  const logPrefix = correlationId ? `[${correlationId}]` : '[Email]';
  
  try {
    validateEmailConfig();
    const resend = getResendClient();

    await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL!,
      to: data.email,
      subject: 'Thank you for contacting ProctAI',
      html: createContactUserEmailHtml(data.name),
    });

    console.log(
      `${logPrefix} [${new Date().toISOString()}] Contact user acknowledgment sent`,
      {
        correlationId,
        timestamp: new Date().toISOString(),
        recipientEmail: data.email,
        emailType: 'contact_user_acknowledgment',
      }
    );
  } catch (error) {
    console.error(
      `${logPrefix} [${new Date().toISOString()}] Failed to send contact user acknowledgment`,
      {
        correlationId,
        timestamp: new Date().toISOString(),
        recipientEmail: data.email,
        emailType: 'contact_user_acknowledgment',
        error: error instanceof Error ? error.message : String(error),
        // Note: Not logging API keys or full email content
      }
    );
    // Don't throw - email failure is non-critical
  }
}

/**
 * Send email notification to ProctAI team for demo request
 */
export async function sendDemoTeamNotification(
  data: DemoRequestData,
  correlationId?: string
): Promise<void> {
  const logPrefix = correlationId ? `[${correlationId}]` : '[Email]';
  
  try {
    validateEmailConfig();
    const resend = getResendClient();

    await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL!,
      to: process.env.PROCTAI_EMAIL!,
      subject: '[Website Lead] Demo Request',
      html: createDemoTeamEmailHtml(data),
    });

    console.log(
      `${logPrefix} [${new Date().toISOString()}] Demo team notification sent`,
      {
        correlationId,
        timestamp: new Date().toISOString(),
        recipientEmail: data.email,
        emailType: 'demo_team_notification',
      }
    );
  } catch (error) {
    console.error(
      `${logPrefix} [${new Date().toISOString()}] Failed to send demo team notification`,
      {
        correlationId,
        timestamp: new Date().toISOString(),
        recipientEmail: data.email,
        emailType: 'demo_team_notification',
        error: error instanceof Error ? error.message : String(error),
        // Note: Not logging API keys or full email content
      }
    );
    // Don't throw - email failure is non-critical
  }
}

/**
 * Send acknowledgment email to user for demo request
 */
export async function sendDemoUserAcknowledgment(
  data: DemoRequestData,
  correlationId?: string
): Promise<void> {
  const logPrefix = correlationId ? `[${correlationId}]` : '[Email]';
  
  try {
    validateEmailConfig();
    const resend = getResendClient();

    await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL!,
      to: data.email,
      subject: 'Your ProctAI Demo Request',
      html: createDemoUserEmailHtml(data.name, data.preferredDate),
    });

    console.log(
      `${logPrefix} [${new Date().toISOString()}] Demo user acknowledgment sent`,
      {
        correlationId,
        timestamp: new Date().toISOString(),
        recipientEmail: data.email,
        emailType: 'demo_user_acknowledgment',
      }
    );
  } catch (error) {
    console.error(
      `${logPrefix} [${new Date().toISOString()}] Failed to send demo user acknowledgment`,
      {
        correlationId,
        timestamp: new Date().toISOString(),
        recipientEmail: data.email,
        emailType: 'demo_user_acknowledgment',
        error: error instanceof Error ? error.message : String(error),
        // Note: Not logging API keys or full email content
      }
    );
    // Don't throw - email failure is non-critical
  }
}
