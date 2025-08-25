/* Validation types */

/**
 * Represents the validation error for a field.
 */
export interface ValidationError {
  field: string;
  message: string;
}

/**
 * Represents the result of a validation process.
 */
export interface ValidationResult {
  isValid: boolean;
  errors: ValidationError[];
}
