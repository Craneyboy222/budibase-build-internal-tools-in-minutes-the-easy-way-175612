/* Event configuration */
export const EVENT_CONFIG = {
  maxListeners: 100, // Maximum number of event listeners
  defaultThrottleTime: 500, // Throttle time in milliseconds for high-frequency events
  logging: true, // Enable logging of events
  errorHandling: {
    retryLimit: 5,
    notificationEmail: 'support@enterpriseapp.com'
  }
};