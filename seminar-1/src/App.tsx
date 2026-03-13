import './App.css'
import {
  describePerson,
  type FormData,
  type ValidationRules,
  validateForm,
  processValue,
} from './seminar1-tasks'

const demoPerson = {
  name: 'Денис',
  age: 25,
  hobbies: ['чтение', 'спорт'],
  gender: 'MALE',
}

const demoFormData: FormData = {
  username: '',
  email: 'user@example.com',
  age: 0,
}

const formValidationRules: ValidationRules = {
  username: (value, field) => {
    if (typeof value === 'string' && value.trim() === '') {
      return `Поле '${field}' не может быть пустым`
    }
    return null
  },
  email: (value, field) => {
    if (typeof value === 'string' && value.trim() === '') {
      return `Поле '${field}' не может быть пустым`
    }
    return null
  },
  age: (value, field) => {
    if (typeof value === 'number' && value <= 0) {
      return `Поле '${field}' должно быть больше нуля`
    }
    return null
  },
}

const formErrors = validateForm(demoFormData, formValidationRules)

function App() {
  return (
    <main style={{ padding: '2rem', fontFamily: 'system-ui, sans-serif' }}>
      <h1>Семинар 1 — задачи TypeScript</h1>

      <section style={{ marginTop: '2rem' }}>
        <h2>Задание 1: Описание человека</h2>
        <p>{describePerson(demoPerson)}</p>
      </section>

      <section style={{ marginTop: '2rem' }}>
        <h2>Задание 2: Валидация формы</h2>
        <pre>{JSON.stringify(demoFormData, null, 2)}</pre>
        <h3>Ошибки валидации:</h3>
        <pre>{JSON.stringify(formErrors, null, 2)}</pre>
      </section>

      <section style={{ marginTop: '2rem' }}>
        <h2>Задание 3: Сужение типов</h2>
        <ul>
          <li>
            Строка: {String(processValue('hello'))}
          </li>
          <li>
            Число: {String(processValue(4))}
          </li>
          <li>
            Булево: {String(processValue(true))}
          </li>
        </ul>
      </section>
    </main>
  )
}

export default App
