/* API types */

/**
 * Represents a generic API response.
 */
export interface ApiResponse<T> {
  data: T;
  message: string;
}

/**
 * Represents the structure of an error returned by the API.
 */
export interface ApiError {
  code: number;
  message: string;
  details?: string;
}
