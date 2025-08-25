/* Form configuration */
export const FORM_CONFIG = {
  validation: {
    emailRegex: /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/,
    passwordMinLength: 8,
    usernameRegex: /^[a-zA-Z0-9_]{3,16}$/
  },
  submission: {
    maxRetries: 3,
    timeout: 10000 // Timeout in milliseconds
  }
};