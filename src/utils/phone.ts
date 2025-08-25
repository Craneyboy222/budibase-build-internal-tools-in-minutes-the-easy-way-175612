/* Phone utilities */

export function formatPhoneNumber(phone: string): string {
  const cleaned = ('' + phone).replace(/\D/g, '');
  const match = cleaned.match(/^(\d{3})(\d{3})(\d{4})$/);
  if (match) {
    return '(' + match[1] + ') ' + match[2] + '-' + match[3];
  }
  throw new Error('Invalid phone number');
}

export function validatePhoneNumber(phone: string): boolean {
  const re = /^\(\d{3}\) \d{3}-\d{4}$/;
  return re.test(phone);
}