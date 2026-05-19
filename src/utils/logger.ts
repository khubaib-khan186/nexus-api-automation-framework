type LogLevel = 'info' | 'warn' | 'error' | 'debug';

interface LogContext {
  method?: string;
  url?: string;
  status?: number;
  requestBody?: unknown;
  responseBody?: unknown;
  error?: string;
  stack?: string;
}

function formatEntry(level: LogLevel, message: string, context?: LogContext): string {
  return JSON.stringify(
    {
      timestamp: new Date().toISOString(),
      level,
      message,
      ...context,
    },
    null,
    0,
  );
}

export const logger = {
  info(message: string, context?: LogContext): void {
    console.log(formatEntry('info', message, context));
  },

  debug(message: string, context?: LogContext): void {
    if (process.env.DEBUG_API === 'true') {
      console.debug(formatEntry('debug', message, context));
    }
  },

  warn(message: string, context?: LogContext): void {
    console.warn(formatEntry('warn', message, context));
  },

  error(message: string, context?: LogContext): void {
    console.error(formatEntry('error', message, context));
  },

  request(method: string, url: string, payload?: unknown): void {
    this.info('API request', { method, url, requestBody: payload });
  },

  response(method: string, url: string, status: number, payload?: unknown): void {
    this.info('API response', { method, url, status, responseBody: payload });
  },

  failure(method: string, url: string, error: unknown): void {
    const err = error instanceof Error ? error : new Error(String(error));
    this.error('API call failed', {
      method,
      url,
      error: err.message,
      stack: err.stack,
    });
  },
};
