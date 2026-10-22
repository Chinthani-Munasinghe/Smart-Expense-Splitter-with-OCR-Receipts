/**
 * Async Handler wrapper for Express route handlers
 * Eliminates repetitive try/catch blocks across controllers
 * @param {Function} fn - Asynchronous Express route handler (req, res, next)
 * @returns {Function} Express middleware function
 */
export const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

export default asyncHandler;
