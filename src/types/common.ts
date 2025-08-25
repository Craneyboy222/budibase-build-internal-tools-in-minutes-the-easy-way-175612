/* Common types */

/**
 * Represents a pagination query.
 */
export interface PaginationQuery {
  page: number;
  limit: number;
}

/**
 * Represents a sorting order.
 */
export type SortOrder = 'asc' | 'desc';

/**
 * Represents a localized string object.
 */
export interface LocalizedString {
  [languageCode: string]: string;
}
