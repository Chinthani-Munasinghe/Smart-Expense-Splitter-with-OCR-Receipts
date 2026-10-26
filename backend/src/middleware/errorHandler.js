export function errorHandler(err, req, res, next) {
  console.error('[API Error]:', err);

  // PostgreSQL Unique Constraint Violation
  if (err.code === '23505') {
    return res.status(409).json({
      success: false,
      message: 'A duplicate record already exists (violates unique constraint).',
      detail: err.detail
    });
  }

  // PostgreSQL Foreign Key Violation
  if (err.code === '23503') {
    return res.status(400).json({
      success: false,
      message: 'Referenced entity does not exist or cannot be modified.',
      detail: err.detail
    });
  }

  // PostgreSQL Check Constraint Violation
  if (err.code === '23514') {
    return res.status(400).json({
      success: false,
      message: 'Data validation failed against database check constraints.',
      constraint: err.constraint
    });
  }

  // General Application / Validation Errors
  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    success: false,
    message: err.message || 'An unexpected internal server error occurred.'
  });
}
