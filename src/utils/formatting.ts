export function formatString(template: string, values: { [key: string]: any }): string {
  try {
    return template.replace(/\{\{(\w+)\}\}/g, (match, key) => {
      return typeof values[key] !== 'undefined' ? values[key] : match;
    });
  } catch (error) {
    console.error('Error formatting string', error);
    return template;
  }
}

export function formatNumber(number: number, locale: string = 'en-US'): string {
  try {
    return new Intl.NumberFormat(locale).format(number);
  } catch (error) {
    console.error('Error formatting number', error);
    return number.toString();
  }
}