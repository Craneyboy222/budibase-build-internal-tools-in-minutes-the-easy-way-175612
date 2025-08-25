/* Configuration */

export function getConfigValue(key: string): string {
  const config = {
    apiUrl: 'https://api.example.com',
    oauthClientId: 'your-client-id',
    logLevel: 'debug'
  };
  if (!(key in config)) {
    throw new Error(`Config key ${key} not found`);
  }
  return config[key];
}

export function setConfigValue(key: string, value: string): void {
  // Example: Update the configuration in a secure way
  console.log(`Config key ${key} set to ${value}`);
  // Persist the configuration in a secure storage or environment
}