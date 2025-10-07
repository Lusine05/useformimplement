import { useState } from "react";

type ValidationOptions = {
  required?: boolean;
};

type FieldErrors<T> = {
  [K in keyof T]?: string;
};

export function useForm<T extends Record<string, any>>(initialValues: T) {
  const [values, setValues] = useState<T>(initialValues);
  const [errors, setErrors] = useState<FieldErrors<T>>({});

  function register<K extends keyof T>(name: K, options?: ValidationOptions) {
    return {
      name,
      value: values[name],
      onChange: (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;

        setValues((prev) => ({ ...prev, [name]: value }));

        // Required validation
        if (options?.required && value.trim() === "") {
          setErrors((prev) => ({ ...prev, [name]: "This field is required" }));
        } else {
          setErrors((prev) => {
            const newErrors = { ...prev };
            delete newErrors[name];
            return newErrors;
          });
        }
      }
    };
  }

  function reset() {
    setValues(initialValues);
    setErrors({});
  }

  return { values, errors, register, reset };
}
