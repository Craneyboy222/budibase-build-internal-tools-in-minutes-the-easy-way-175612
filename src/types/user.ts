/* User types */

/**
 * Represents a user in the system.
 */
export interface User {
  id: string;
  username: string;
  email: string;
  roles: Role[];
  /**
   * The preferred language of the user.
   */
  language: string;
}

/**
 * Represents a user role.
 */
export interface Role {
  id: string;
  name: string;
  permissions: Permission[];
}

/**
 * Represents a permission for a role.
 */
export interface Permission {
  id: string;
  name: string;
  description: string;
}
