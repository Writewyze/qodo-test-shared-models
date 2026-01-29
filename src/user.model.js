/**
 * User Model Schema
 * Defines the structure and validation for user entities across all services
 */

export const UserSchema = {
  id: 'string',
  username: 'string',
  emailAddress: 'string',  // Primary email address for the user
  createdAt: 'date',
  updatedAt: 'date'
};

/**
 * Validates a user object against the UserSchema
 * @param {Object} user - The user object to validate
 * @returns {boolean} - True if valid
 * @throws {Error} - If validation fails
 */
export const validateUser = (user) => {
  if (!user.username || user.username.trim().length === 0) {
    throw new Error('Username is required');
  }
  
  if (!user.emailAddress || !user.emailAddress.includes('@')) {
    throw new Error('Invalid email format - must contain @');
  }
  
  if (user.emailAddress.length < 5) {
    throw new Error('Email is too short');
  }
  
  return true;
};

/**
 * Creates a sanitized user object for API responses (removes sensitive data)
 * @param {Object} user - Full user object
 * @returns {Object} - Sanitized user object
 */
export const sanitizeUser = (user) => {
  return {
    id: user.id,
    username: user.username,
    emailAddress: user.emailAddress,
    createdAt: user.createdAt
  };
};

/**
 * User roles enum
 */
export const UserRoles = {
  ADMIN: 'admin',
  USER: 'user',
  MODERATOR: 'moderator'
};
