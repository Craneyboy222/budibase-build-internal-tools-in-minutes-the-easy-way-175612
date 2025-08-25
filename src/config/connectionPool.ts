/* Connection pool configuration */
export const CONNECTION_POOL_CONFIG = {
  max: 50, // Maximum number of connections
  min: 5,  // Minimum number of connections
  idleTimeoutMillis: 30000, // How long a client is allowed to remain idle before being closed
  connectionTimeoutMillis: 2000, // How long to wait for a new client
  ssl: true // Use SSL for connections
};