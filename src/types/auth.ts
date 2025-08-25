/* Authentication types */

/**
 * Represents the authentication data for a session.
 */
export interface AuthData {
  token: string;
  refreshToken: string;
  expiresIn: number; // in seconds
}

/**
 * Represents the payload of a JWT token.
 */
export interface JWTPayload {
  userId: string;
  username: string;
  /**
   * The roles assigned to the user.
   */
  roles: string[];
  /**
   * Token expiration time in Unix timestamp.
   */
  exp: number;
}
