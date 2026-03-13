import { type FC, useEffect, useRef, useState } from 'react'

interface TodoInputProps {
  onAdd: (title: string) => void
  currentTaskTitle: string | null
  previousTaskTitle: string | null
}

export const TodoInput: FC<TodoInputProps> = ({
  onAdd,
  currentTaskTitle,
  previousTaskTitle,
}) => {
  const [value, setValue] = useState('')
  const inputRef = useRef<HTMLInputElement | null>(null)

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus()
    }
  })

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault()
    const trimmed = value.trim()
    if (!trimmed) return
    onAdd(trimmed)
    setValue('')
  }

  return (
    <section className="todo-input">
      <form onSubmit={handleSubmit} className="todo-input__form">
        <input
          ref={inputRef}
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Новая задача..."
        />
        <button type="submit">Добавить</button>
      </form>

      <div className="todo-input__meta">
        <p>
          <strong>Текущая задача:</strong> {currentTaskTitle ?? '—'}
        </p>
        <p>
          <strong>Предыдущая задача:</strong> {previousTaskTitle ?? '—'}
        </p>
      </div>
    </section>
  )
}

