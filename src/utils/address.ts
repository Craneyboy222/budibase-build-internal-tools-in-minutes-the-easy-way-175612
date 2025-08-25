/* Address utilities */

export function validateZipCode(zip: string): boolean {
  const re = /^\d{5}(-\d{4})?$/;
  return re.test(zip);
}

export function formatAddress(address: { street: string, city: string, state: string, zip: string }): string {
  const { street, city, state, zip } = address;
  if (!street || !city || !state || !zip) {
    throw new Error('Incomplete address');
  }
  return `${street}, ${city}, ${state} ${zip}`;
}