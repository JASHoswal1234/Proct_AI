import { google } from 'googleapis';
import type { ContactFormData, DemoRequestData } from './validations';

/**
 * Validate Google Sheets configuration environment variables
 */
function validateSheetsConfig(): void {
  if (!process.env.GOOGLE_SHEETS_CREDENTIALS) {
    throw new Error('Missing GOOGLE_SHEETS_CREDENTIALS environment variable');
  }
  if (!process.env.GOOGLE_SHEETS_SPREADSHEET_ID) {
    throw new Error('Missing GOOGLE_SHEETS_SPREADSHEET_ID environment variable');
  }
}

/**
 * Get authenticated Google Sheets client
 */
function getSheetsClient() {
  validateSheetsConfig();

  // Decode base64-encoded credentials
  const credentialsJson = Buffer.from(
    process.env.GOOGLE_SHEETS_CREDENTIALS!,
    'base64'
  ).toString('utf-8');
  
  const credentials = JSON.parse(credentialsJson);

  // Create JWT auth client
  const auth = new google.auth.GoogleAuth({
    credentials,
    scopes: ['https://www.googleapis.com/auth/spreadsheets'],
  });

  return google.sheets({ version: 'v4', auth });
}

/**
 * Append contact form submission to Google Sheets
 */
export async function appendContactToSheet(
  data: ContactFormData,
  correlationId?: string
): Promise<void> {
  const logPrefix = correlationId ? `[${correlationId}]` : '[Sheets]';
  
  try {
    const sheets = getSheetsClient();
    const spreadsheetId = process.env.GOOGLE_SHEETS_SPREADSHEET_ID!;

    // Format row data: Type, Timestamp, Name, Institution, Email, Phone, Additional Data
    const row = [
      'Contact',
      new Date().toISOString(),
      data.name,
      data.institution,
      data.email,
      data.phone,
      data.message, // Additional Data for contact is the message
    ];

    await sheets.spreadsheets.values.append({
      spreadsheetId,
      range: 'Leads!A1',
      valueInputOption: 'USER_ENTERED',
      insertDataOption: 'INSERT_ROWS',
      requestBody: {
        values: [row],
      },
    });

    console.log(
      `${logPrefix} [${new Date().toISOString()}] Contact form appended to sheet`,
      {
        correlationId,
        timestamp: new Date().toISOString(),
        email: data.email,
        institution: data.institution,
        type: 'contact',
        // Note: Not logging credentials or full sheet data
      }
    );
  } catch (error) {
    console.error(
      `${logPrefix} [${new Date().toISOString()}] Failed to append contact to sheet`,
      {
        correlationId,
        timestamp: new Date().toISOString(),
        email: data.email,
        type: 'contact',
        error: error instanceof Error ? error.message : String(error),
        // Note: Not logging credentials or spreadsheet IDs
      }
    );
    // Don't throw - sheets failure is non-critical
  }
}

/**
 * Append demo request to Google Sheets
 */
export async function appendDemoToSheet(
  data: DemoRequestData,
  correlationId?: string
): Promise<void> {
  const logPrefix = correlationId ? `[${correlationId}]` : '[Sheets]';
  
  try {
    const sheets = getSheetsClient();
    const spreadsheetId = process.env.GOOGLE_SHEETS_SPREADSHEET_ID!;

    // Format row data: Type, Timestamp, Name, Institution, Email, Phone, Additional Data
    const row = [
      'Demo',
      new Date().toISOString(),
      data.name,
      data.institution,
      data.email,
      data.phone,
      new Date(data.preferredDate).toLocaleString(), // Additional Data for demo is the preferred date
    ];

    await sheets.spreadsheets.values.append({
      spreadsheetId,
      range: 'Leads!A1',
      valueInputOption: 'USER_ENTERED',
      insertDataOption: 'INSERT_ROWS',
      requestBody: {
        values: [row],
      },
    });

    console.log(
      `${logPrefix} [${new Date().toISOString()}] Demo request appended to sheet`,
      {
        correlationId,
        timestamp: new Date().toISOString(),
        email: data.email,
        institution: data.institution,
        type: 'demo',
        // Note: Not logging credentials or full sheet data
      }
    );
  } catch (error) {
    console.error(
      `${logPrefix} [${new Date().toISOString()}] Failed to append demo to sheet`,
      {
        correlationId,
        timestamp: new Date().toISOString(),
        email: data.email,
        type: 'demo',
        error: error instanceof Error ? error.message : String(error),
        // Note: Not logging credentials or spreadsheet IDs
      }
    );
    // Don't throw - sheets failure is non-critical
  }
}
