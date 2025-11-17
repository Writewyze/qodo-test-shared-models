/**
 * Shared Models Library
 * Exports all data models and validation functions
 */

export { UserSchema, validateUser, sanitizeUser, UserRoles } from './user.model.js';

// Export version for compatibility checking
export const MODELS_VERSION = '1.0.0';
