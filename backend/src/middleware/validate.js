import AppError from '../utils/AppError.js';

/**
 * Zod validation middleware factory
 * @param {import('zod').ZodSchema} schema - Zod schema to validate against
 * @param {'body'|'query'|'params'} [target='body'] - Target property on the request
 * @returns {Function} Express middleware function
 */
export const validate = (schema, target = 'body') => {
  return async (req, res, next) => {
    try {
      const parsed = await schema.parseAsync(req[target]);
      // Assign parsed & sanitized data back to the request
      req[target] = parsed;
      next();
    } catch (err) {
      if (err.errors) {
        // Format Zod issues into user-friendly structure
        const formattedErrors = err.errors.map((issue) => ({
          field: issue.path.join('.'),
          message: issue.message
        }));

        return next(
          new AppError('Validation error: Please check your input fields', 400, formattedErrors)
        );
      }
      next(err);
    }
  };
};

export default validate;
