import AppError from '../utils/AppError.js';

/**
 * Global centralized error handling middleware
 */
export const errorHandler = (err, req, res, next) => {
  let error = err;

  // Set default status code and message
  let statusCode = error.statusCode || 500;
  let message = error.message || 'An unexpected internal server error occurred';
  let errors = error.errors || [];

  // Handle Bad JSON syntax in request body
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    statusCode = 400;
    message = 'Malformed JSON payload in request body';
    errors = [{ field: 'body', message: 'Invalid JSON syntax' }];
  }

  // Handle PostgreSQL Unique Constraint Violation (Error Code 23505)
  if (err.code === '23505') {
    statusCode = 409;
    message = 'A record with this information already exists';
    if (err.detail && err.detail.includes('email')) {
      message = 'An account with this email address already exists';
      errors = [{ field: 'email', message: 'Email address is already registered' }];
    }
  }

  // Handle PostgreSQL Foreign Key Violation (Error Code 23503)
  if (err.code === '23503') {
    statusCode = 400;
    message = 'Referenced entity does not exist';
  }

  // Handle JWT specific errors
  if (err.name === 'JsonWebTokenError') {
    statusCode = 401;
    message = 'Invalid authentication token. Please sign in again.';
  } else if (err.name === 'TokenExpiredError') {
    statusCode = 401;
    message = 'Authentication token has expired. Please sign in again.';
  }

  // Log error details for server debugging (never expose sensitive data)
  if (process.env.NODE_ENV !== 'test') {
    if (statusCode >= 500) {
      console.error('[Internal Server Error]', {
        message: err.message,
        stack: err.stack,
        url: req.originalUrl,
        method: req.method
      });
    } else {
      console.warn(`[Client Error ${statusCode}] ${req.method} ${req.originalUrl}: ${message}`);
    }
  }

  // Respond with sanitized, consistent error format
  res.status(statusCode).json({
    success: false,
    message,
    errors: Array.isArray(errors) ? errors : [errors],
    ...(process.env.NODE_ENV === 'development' && statusCode >= 500
      ? { stack: err.stack }
      : {})
  });
};

export default errorHandler;
