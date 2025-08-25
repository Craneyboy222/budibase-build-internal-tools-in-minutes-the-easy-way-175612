/* Database types */

/**
 * Represents a database entity with common fields.
 */
export interface DbEntity {
  id: string;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Represents the user database schema.
 */
export interface DbUser extends DbEntity {
  email: string;
  username: string;
  passwordHash: string;
}

/**
 * Represents the role database schema.
 */
export interface DbRole extends DbEntity {
  name: string;
  permissions: string[]; // Permission IDs
}
