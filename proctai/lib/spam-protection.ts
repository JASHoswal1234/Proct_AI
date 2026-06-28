/**
 * Check if a form submission is spam based on honeypot field
 * The honeypot field should be hidden from real users but visible to bots
 * 
 * @param honeypotValue - Value of the honeypot field (_honeypot)
 * @returns true if spam detected, false otherwise
 */
export function isSpam(honeypotValue?: string): boolean {
  return honeypotValue !== undefined && honeypotValue !== '';
}
