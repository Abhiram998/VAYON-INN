export type SecurityEventType =
  | "inquiry.rejected.origin"
  | "inquiry.rejected.validation"
  | "inquiry.rejected.rate_limit"
  | "inquiry.rejected.spam_check"
  | "inquiry.delivery_failed"
  | "inquiry.sent"
  | "rooms.error";

export interface SecurityLogEntry {
  event: SecurityEventType;
  code: string;
  ts: string;
  meta?: Record<string, string | number | boolean>;
}

/**
 * Privacy-safe structured security logger.
 * Never logs secrets, API keys, tokens, full email addresses, phone numbers,
 * client IP addresses, or free-text message bodies.
 */
export function logSecurityEvent(
  event: SecurityEventType,
  code: string,
  meta?: Record<string, string | number | boolean>
): void {
  const entry: SecurityLogEntry = {
    event,
    code,
    ts: new Date().toISOString(),
    ...(meta ? { meta } : {}),
  };
  if (event === "rooms.error" || event === "inquiry.delivery_failed") {
    console.error(JSON.stringify(entry));
  } else {
    console.info(JSON.stringify(entry));
  }
}
