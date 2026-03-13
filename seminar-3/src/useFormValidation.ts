import { useCallback, useEffect, useMemo, useState } from 'react'

export interface FormValues {
  name: string
  email: string
  password: string
}

export interface FormValidity {
  name: boolean
  email: boolean
  password: boolean
  isFormValid: boolean
}

export interface FormErrors {
  name: string | null
  email: string | null
  password: string | null
}

export function useFormValidation(initialValues: FormValues) {
  const [values, setValues] = useState<FormValues>(initialValues)
  const [touched, setTouched] = useState<Record<keyof FormValues, boolean>>({
    name: false,
    email: false,
    password: false,
  })

  const errors: FormErrors = useMemo(() => {
    const next: FormErrors = {
      name: null,
      email: null,
      password: null,
    }

    if (!values.name || values.name.trim().length < 3) {
      next.name = 'Имя должно содержать хотя бы 3 символа'
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!values.email || !emailPattern.test(values.email)) {
      next.email = 'Введите правильный email'
    }

    if (!values.password || values.password.length < 6) {
      next.password = 'Пароль должен быть не менее 6 символов'
    }

    return next
  }, [values])

  const validity: FormValidity = useMemo(
    () => ({
      name: !errors.name,
      email: !errors.email,
      password: !errors.password,
      isFormValid: !errors.name && !errors.email && !errors.password,
    }),
    [errors],
  )

  const handleChange = useCallback(
    (field: keyof FormValues, value: string) => {
      setValues((prev) => ({
        ...prev,
        [field]: value,
      }))
    },
    [],
  )

  const markTouched = useCallback((field: keyof FormValues) => {
    setTouched((prev) => ({
      ...prev,
      [field]: true,
    }))
  }, [])

  useEffect(() => {
    void validity
  }, [validity])

  return {
    values,
    errors,
    validity,
    touched,
    handleChange,
    markTouched,
  }
}

