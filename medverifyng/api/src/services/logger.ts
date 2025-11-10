/**
 * Structured logging service with redaction
 */

import { ENV } from '../config/env';

type LogLevel = 'debug' | 'info' | 'warn' | 'error';

function shouldLog(level: LogLevel): boolean {
  const levels: LogLevel[] = ['debug', 'info', 'warn', 'error'];
  const configLevel = ENV.LOG_LEVEL as LogLevel;
  return levels.indexOf(level) >= levels.indexOf(configLevel);
}

function log(level: LogLevel, message: string, meta?: any): void {
  if (!shouldLog(level)) return;

  const timestamp = new Date().toISOString();
  const entry = {
    timestamp,
    level,
    message,
    ...(meta && { meta: redact(meta) }),
  };

  console.log(JSON.stringify(entry));
}

/**
 * Redact sensitive fields from logs
 */
function redact(obj: any): any {
  if (typeof obj !== 'object' || obj === null) return obj;

  const redacted = { ...obj };
  const sensitiveKeys = ['password', 'token', 'apiKey'];

  for (const key of Object.keys(redacted)) {
    if (sensitiveKeys.includes(key)) {
      redacted[key] = '[REDACTED]';
    } else if (typeof redacted[key] === 'object') {
      redacted[key] = redact(redacted[key]);
    }
  }

  return redacted;
}

export const logger = {
  debug: (msg: string, meta?: any) => log('debug', msg, meta),
  info: (msg: string, meta?: any) => log('info', msg, meta),
  warn: (msg: string, meta?: any) => log('warn', msg, meta),
  error: (msg: string, meta?: any) => log('error', msg, meta),
};
