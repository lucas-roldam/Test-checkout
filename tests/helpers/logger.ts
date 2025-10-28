export type LogLevel = 'info' | 'warn' | 'error';

function formatMessage(scope: string, level: LogLevel, message: string): string {
  const timestamp = new Date().toISOString();
  return `[${timestamp}] [${scope}] [${level.toUpperCase()}] ${message}`;
}

function emit(level: LogLevel, scope: string, message: string, error?: unknown): void {
  const formattedMessage = formatMessage(scope, level, message);

  switch (level) {
    case 'warn':
      console.warn(formattedMessage);
      break;
    case 'error':
      console.error(formattedMessage, error);
      break;
    default:
      console.info(formattedMessage);
  }
}

export interface Logger {
  info: (message: string) => void;
  warn: (message: string) => void;
  error: (message: string, error?: unknown) => void;
}

export function createLogger(scope: string): Logger {
  return {
    info: (message: string) => emit('info', scope, message),
    warn: (message: string) => emit('warn', scope, message),
    error: (message: string, error?: unknown) => emit('error', scope, message, error),
  };
}
