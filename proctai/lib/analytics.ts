/**
 * Analytics tracking utilities for Google Analytics 4
 * Client-side only - safe to call from server with automatic guards
 */

/**
 * Analytics event constants
 */
export const ANALYTICS_EVENTS = {
  CONTACT_FORM_SUBMITTED: 'contact_form_submitted',
  DEMO_REQUEST_SUBMITTED: 'demo_request_submitted',
  CTA_CLICKED: 'cta_clicked',
} as const;

/**
 * Type for analytics event names
 */
export type AnalyticsEvent = typeof ANALYTICS_EVENTS[keyof typeof ANALYTICS_EVENTS];

/**
 * Extend window interface for gtag
 */
declare global {
  interface Window {
    gtag?: (
      command: 'event' | 'config' | 'js',
      targetOrEventName: string,
      params?: Record<string, unknown>
    ) => void;
  }
}

/**
 * Track an analytics event with Google Analytics 4
 * Safe to call from both client and server (no-op on server)
 * 
 * @param eventName - Name of the event to track
 * @param params - Optional event parameters
 */
export function trackEvent(
  eventName: string,
  params?: Record<string, unknown>
): void {
  // Server-side guard - return early if window is undefined
  if (typeof window === 'undefined') {
    return;
  }

  // Check if GA ID is configured
  const gaId = process.env.NEXT_PUBLIC_GA_ID;
  if (!gaId) {
    // Analytics not configured - silently return
    return;
  }

  // Check if gtag is available
  if (typeof window.gtag !== 'function') {
    console.warn('[Analytics] gtag function not available');
    return;
  }

  // Send event to Google Analytics
  try {
    window.gtag('event', eventName, {
      ...params,
      // Add timestamp for debugging
      event_timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error('[Analytics] Failed to track event:', eventName, error);
  }
}

/**
 * Track contact form submission
 */
export function trackContactFormSubmission(params?: {
  institution?: string;
  studentCount?: number;
}): void {
  trackEvent(ANALYTICS_EVENTS.CONTACT_FORM_SUBMITTED, params);
}

/**
 * Track demo request submission
 */
export function trackDemoRequestSubmission(params?: {
  institution?: string;
  preferredDate?: string;
}): void {
  trackEvent(ANALYTICS_EVENTS.DEMO_REQUEST_SUBMITTED, params);
}

/**
 * Track CTA click
 */
export function trackCTAClick(params?: {
  ctaId?: string;
  ctaText?: string;
  location?: string;
}): void {
  trackEvent(ANALYTICS_EVENTS.CTA_CLICKED, params);
}
