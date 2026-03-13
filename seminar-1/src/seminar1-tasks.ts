export type Gender = 'MALE' | 'FEMALE'

export interface Person {
  name: string
  age: number
  hobbies: string[]
  gender: Gender
}

export function describePerson(person: Person): string {
  const hobbiesPart =
    person.hobbies.length > 0 ? person.hobbies.join(', ') : 'ничем не увлекается'

  const genderHumanReadable =
    person.gender === 'MALE' ? 'Мужской' : 'Женский'

  return `${person.name}, ${person.age} лет, любит: ${hobbiesPart}. Пол: ${genderHumanReadable}.`
}

export interface FormData {
  username: string
  email: string
  age: number
}

export type FormField = keyof FormData

export type ValidationRules = {
  [K in keyof FormData]?: (value: FormData[K], field: K) => string | null
}

export type ValidationErrors = {
  [K in keyof FormData]?: string
}

export function validateForm(
  data: FormData,
  rules: ValidationRules,
): ValidationErrors {
  const errors: ValidationErrors = {}

  ;(Object.keys(data) as (keyof FormData)[]).forEach((field) => {
    const rule = rules[field]
    if (!rule) return

    const value = data[field]
    const error = rule(value as never, field as never)
    if (error) {
      errors[field] = error
    }
  })

  return errors
}

export type ProcessableValue = string | number | boolean

export function processValue(value: ProcessableValue): ProcessableValue {
  if (typeof value === 'string') {
    return value.toUpperCase()
  }

  if (typeof value === 'number') {
    return value * value
  }

  if (typeof value === 'boolean') {
    return !value
  }

  return value
}

