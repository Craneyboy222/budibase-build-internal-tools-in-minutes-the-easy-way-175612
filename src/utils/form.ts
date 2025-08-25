export function validateForm(formData: Record<string, any>, rules: Record<string, any>): boolean {
  for (const field in rules) {
    const rule = rules[field];
    if (rule.required && !formData[field]) {
      return false;
    }
    if (rule.pattern && !rule.pattern.test(formData[field])) {
      return false;
    }
  }
  return true;
}

export function serializeForm(formElement: HTMLFormElement): Record<string, any> {
  const formData = new FormData(formElement);
  const data: Record<string, any> = {};
  formData.forEach((value, key) => {
    data[key] = value;
  });
  return data;
}