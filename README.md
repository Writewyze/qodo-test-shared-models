# Shared Models Library

Common data models and validation schemas used across all microservices in the Qodo test application.

## Installation

```bash
npm install @qodo-test/shared-models
```

## Usage

```javascript
import { UserSchema, validateUser, sanitizeUser } from '@qodo-test/shared-models';

// Validate a user object
const user = {
  id: '123',
  username: 'johndoe',
  email: 'john@example.com',
  createdAt: new Date()
};

validateUser(user); // throws error if invalid

// Sanitize user for API response
const safeUser = sanitizeUser(user);
```

## Models

### UserSchema
Defines the structure of user entities:
- `id` (string): Unique user identifier
- `username` (string): User's display name
- `email` (string): User's email address
- `createdAt` (date): Account creation timestamp
- `updatedAt` (date): Last update timestamp

## Validation Functions

### validateUser(user)
Validates a user object against UserSchema requirements.

### sanitizeUser(user)
Removes sensitive fields from user objects before API responses.

## Version

Current version: 1.0.0
