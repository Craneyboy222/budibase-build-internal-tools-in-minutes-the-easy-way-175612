import { useState } from 'react';

interface UseForm<T> {
  values: T;
  handleChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  resetForm: () => void;
}

export const useForm = <T>(initialValues: T): UseForm<T> => {
  const [values, setValues] = useState<T>(initialValues);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setValues({ ...values, [name]: value });
  };

  const resetForm = () => {
    setValues(initialValues);
  };

  return { values, handleChange, resetForm };
};