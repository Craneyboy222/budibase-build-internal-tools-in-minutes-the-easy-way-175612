export function capitalizeFirstLetter(string: string): string {
  try {
    return string.charAt(0).toUpperCase() + string.slice(1);
  } catch (error) {
    console.error('Error capitalizing first letter', error);
    return string;
  }
}

export function toCamelCase(string: string): string {
  try {
    return string.replace(/[-_\s]+(.)?/g, (_, char) => char ? char.toUpperCase() : '');
  } catch (error) {
    console.error('Error converting to camel case', error);
    return string;
  }
}