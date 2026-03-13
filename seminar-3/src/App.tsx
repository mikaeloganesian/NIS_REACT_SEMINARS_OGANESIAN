import './App.css'
import { useCallback, useEffect, useRef, useState } from 'react'
import { useFormValidation, type FormValues } from './useFormValidation'

function App() {
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null)
  const nameRef = useRef<HTMLInputElement | null>(null)
  const emailRef = useRef<HTMLInputElement | null>(null)
  const passwordRef = useRef<HTMLInputElement | null>(null)

  const { values, errors, validity, touched, handleChange, markTouched } =
    useFormValidation({
      name: '',
      email: '',
      password: '',
    })

  const [isSubmitEnabled, setIsSubmitEnabled] = useState(false)

  useEffect(() => {
    setIsSubmitEnabled(validity.isFormValid)
  }, [validity.isFormValid])

  const handleFieldChange = useCallback(
    (field: keyof FormValues) =>
      (event: React.ChangeEvent<HTMLInputElement>) => {
        handleChange(field, event.target.value)
      },
    [handleChange],
  )

  const handleBlur = useCallback(
    (field: keyof FormValues) => () => {
      markTouched(field)
    },
    [markTouched],
  )

  const focusFirstInvalidField = () => {
    if (!validity.name && nameRef.current) {
      nameRef.current.focus()
      return
    }
    if (!validity.email && emailRef.current) {
      emailRef.current.focus()
      return
    }
    if (!validity.password && passwordRef.current) {
      passwordRef.current.focus()
    }
  }

  const handleSubmit = useCallback(
    (event: React.FormEvent) => {
      event.preventDefault()

      if (!validity.isFormValid) {
        markTouched('name')
        markTouched('email')
        markTouched('password')
        focusFirstInvalidField()
        setSubmittedMessage(null)
        return
      }

      setSubmittedMessage('Форма успешно отправлена')
    },
    [markTouched, validity.isFormValid],
  )

  return (
    <main className="form-page">
      <section className="form-container">
        <h1>Форма пользователя</h1>
        <form onSubmit={handleSubmit} noValidate>
          <div className="field">
            <label htmlFor="name" className="field-label">
              Имя
              <span className="required-hint">
                Обязательное поле <span className="required-asterisk">*</span>
              </span>
            </label>
            <input
              ref={nameRef}
              id="name"
              type="text"
              value={values.name}
              onChange={handleFieldChange('name')}
              onBlur={handleBlur('name')}
              placeholder="Введите имя"
            />
            {touched.name && errors.name && (
              <p className="field-error">{errors.name}</p>
            )}
          </div>

          <div className="field">
            <label htmlFor="email" className="field-label">
              Email
              <span className="required-hint">
                Обязательное поле <span className="required-asterisk">*</span>
              </span>
            </label>
            <input
              ref={emailRef}
              id="email"
              type="email"
              value={values.email}
              onChange={handleFieldChange('email')}
              onBlur={handleBlur('email')}
              placeholder="Введите email"
            />
            {touched.email && errors.email && (
              <p className="field-error">{errors.email}</p>
            )}
          </div>

          <div className="field">
            <label htmlFor="password" className="field-label">
              Пароль
              <span className="required-hint">
                Обязательное поле <span className="required-asterisk">*</span>
              </span>
            </label>
            <input
              ref={passwordRef}
              id="password"
              type="password"
              value={values.password}
              onChange={handleFieldChange('password')}
              onBlur={handleBlur('password')}
              placeholder="Введите пароль"
            />
            {touched.password && errors.password && (
              <p className="field-error">{errors.password}</p>
            )}
          </div>

          <button type="submit" disabled={!isSubmitEnabled}>
            Отправить
          </button>

          {submittedMessage && (
            <p className="success-message">{submittedMessage}</p>
          )}
        </form>
      </section>
    </main>
  )
}

export default App
