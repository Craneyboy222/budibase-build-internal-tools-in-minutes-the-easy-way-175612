import { useState } from 'react';

interface ValidationError {
  [key: string]: string;
}

interface UseValidation {
  errors: ValidationError;
  validate: (values: { [key: string]: any }) => boolean;
}

export const useValidation = (validateFunction: (values: { [key: string]: any }) => ValidationError): UseValidation => {
  const [errors, setErrors] = useState<ValidationError>({});

  const validate = (values: { [key: string]: any }): boolean => {
    const validationErrors = validateFunction(values);
    setErrors(validationErrors);
    return Object.keys(validationErrors).length === 0;
  };

  return { errors, validate };
};