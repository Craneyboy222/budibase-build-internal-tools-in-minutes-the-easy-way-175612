/* Error types */

/**
 * Represents a generic error with an optional cause.
 */
export class AppError extends Error {
  public code: string;
  public cause?: Error;

  constructor(message: string, code: string, cause?: Error) {
    super(message);
    this.code = code;
    this.cause = cause;
  }
}

/**
 * Represents a network error.
 */
export class NetworkError extends AppError {
  constructor(message: string, cause?: Error) {
    super(message, 'NETWORK_ERROR', cause);
  }
}

/**
 * Represents an authorization error.
 */
export class AuthorizationError extends AppError {
  constructor(message: string, cause?: Error) {
    super(message, 'AUTHORIZATION_ERROR', cause);
  }
}
