import AppError from '../utils/AppError.js';

/**
 * 404 Not Found Middleware
 * Catches unhandled routes and forwards an AppError to the global error handler
 */
export const notFound = (req, res, next) => {
  next(new AppError(`Endpoint not found: [${req.method}] ${req.originalUrl}`, 404));
};

export default notFound;
