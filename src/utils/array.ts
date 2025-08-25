export function uniqueArray<T>(array: T[]): T[] {
  try {
    return Array.from(new Set(array));
  } catch (error) {
    console.error('Error creating unique array', error);
    return array;
  }
}

export function flattenArray<T>(array: any[]): T[] {
  try {
    return array.reduce((acc, val) => acc.concat(Array.isArray(val) ? flattenArray(val) : val), []);
  } catch (error) {
    console.error('Error flattening array', error);
    return array;
  }
}