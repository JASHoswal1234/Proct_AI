import { LRUCache } from 'lru-cache';

/**
 * Rate limit configuration
 */
const RATE_LIMIT_WINDOW = 60 * 60 * 1000; // 60 minutes in milliseconds
const MAX_REQUESTS_PER_WINDOW = 10;

/**
 * Rate limit result interface
 */
export interface RateLimitResult {
  success: boolean;
  remaining: number;
}

/**
 * Rate limit entry tracking submission count and timestamp
 */
interface RateLimitEntry {
  count: number;
  firstRequestTime: number;
}

/**
 * LRU cache for storing rate limit data
 * Each entry expires after RATE_LIMIT_WINDOW milliseconds
 */
const rateLimitCache = new LRUCache<string, RateLimitEntry>({
  max: 1000, // Maximum number of IPs to track
  ttl: RATE_LIMIT_WINDOW, // Time to live in milliseconds
});

/**
 * Check if an IP address is within rate limit
 * Allows MAX_REQUESTS_PER_WINDOW requests per RATE_LIMIT_WINDOW
 * 
 * @param ip - IP address to check
 * @returns Rate limit result with success status and remaining count
 */
export function checkRateLimit(ip: string): RateLimitResult {
  const now = Date.now();
  const entry = rateLimitCache.get(ip);

  if (!entry) {
    // First request from this IP
    rateLimitCache.set(ip, {
      count: 1,
      firstRequestTime: now,
    });
    return {
      success: true,
      remaining: MAX_REQUESTS_PER_WINDOW - 1,
    };
  }

  // Check if window has expired
  if (now - entry.firstRequestTime >= RATE_LIMIT_WINDOW) {
    // Reset the counter for new window
    rateLimitCache.set(ip, {
      count: 1,
      firstRequestTime: now,
    });
    return {
      success: true,
      remaining: MAX_REQUESTS_PER_WINDOW - 1,
    };
  }

  // Within the same window
  if (entry.count >= MAX_REQUESTS_PER_WINDOW) {
    // Rate limit exceeded
    return {
      success: false,
      remaining: 0,
    };
  }

  // Increment count
  entry.count += 1;
  rateLimitCache.set(ip, entry);

  return {
    success: true,
    remaining: MAX_REQUESTS_PER_WINDOW - entry.count,
  };
}

/**
 * Extract IP address from request headers
 * Checks x-forwarded-for header (used by Vercel) first
 * 
 * @param headers - Request headers
 * @returns IP address or 'unknown' if not found
 */
export function getClientIp(headers: Headers): string {
  // Check x-forwarded-for header (Vercel and most proxies)
  const forwardedFor = headers.get('x-forwarded-for');
  if (forwardedFor) {
    // x-forwarded-for can contain multiple IPs, take the first one
    return forwardedFor.split(',')[0].trim();
  }

  // Fallback to x-real-ip
  const realIp = headers.get('x-real-ip');
  if (realIp) {
    return realIp.trim();
  }

  // If no IP found, use 'unknown'
  return 'unknown';
}
