/**
 * Custom Logger Utility
 *
 * Provides consistent logging across the test suite
 * with log levels and formatting.
 */

type LogLevel = 'debug' | 'info' | 'warn' | 'error';

interface LogMessage {
  level: LogLevel;
  message: string;
  timestamp: string;
  context?: string;
}

/**
 * Logger class for test execution logging
 */
export class Logger {
  private context: string;
  private static readonly LOG_LEVELS: Record<LogLevel, number> = {
    debug: 0,
    info: 1,
    warn: 2,
    error: 3,
  };
  private static currentLevel: LogLevel = 'info';

  constructor(context: string) {
    this.context = context;
  }

  /**
   * Set the global log level
   */
  static setLogLevel(level: LogLevel): void {
    Logger.currentLevel = level;
  }

  /**
   * Format a log message
   */
  private format(level: LogLevel, message: string): LogMessage {
    return {
      level,
      message,
      timestamp: new Date().toISOString(),
      context: this.context,
    };
  }

  /**
   * Check if a log level should be output
   */
  private shouldLog(level: LogLevel): boolean {
    return Logger.LOG_LEVELS[level] >= Logger.LOG_LEVELS[Logger.currentLevel];
  }

  /**
   * Output a log message
   */
  private output(logMessage: LogMessage): void {
    const { level, message, timestamp, context } = logMessage;
    const prefix = `[${timestamp}] [${level.toUpperCase()}] [${context}]`;

    switch (level) {
      case 'error':
        console.error(`${prefix} ${message}`);
        break;
      case 'warn':
        console.warn(`${prefix} ${message}`);
        break;
      case 'debug':
        console.debug(`${prefix} ${message}`);
        break;
      default:
        console.log(`${prefix} ${message}`);
    }
  }

  /**
   * Log debug message
   */
  debug(message: string): void {
    if (this.shouldLog('debug')) {
      this.output(this.format('debug', message));
    }
  }

  /**
   * Log info message
   */
  info(message: string): void {
    if (this.shouldLog('info')) {
      this.output(this.format('info', message));
    }
  }

  /**
   * Log warning message
   */
  warn(message: string): void {
    if (this.shouldLog('warn')) {
      this.output(this.format('warn', message));
    }
  }

  /**
   * Log error message
   */
  error(message: string): void {
    if (this.shouldLog('error')) {
      this.output(this.format('error', message));
    }
  }

  /**
   * Log test step
   */
  step(stepNumber: number, description: string): void {
    this.info(`Step ${stepNumber}: ${description}`);
  }

  /**
   * Log test start
   */
  testStart(testName: string): void {
    this.info(`========== Starting Test: ${testName} ==========`);
  }

  /**
   * Log test end
   */
  testEnd(testName: string, passed: boolean): void {
    const status = passed ? 'PASSED' : 'FAILED';
    this.info(`========== Test ${status}: ${testName} ==========`);
  }
}

/**
 * Create a logger instance with context
 * @param context - Logger context (usually test file or class name)
 */
export function createLogger(context: string): Logger {
  return new Logger(context);
}
