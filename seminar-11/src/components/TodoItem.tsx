import type { FC } from 'react'
import type { Todo } from './TodoTypes'

interface TodoItemProps {
  todo: Todo
  onToggleCompleted: (id: number) => void
  onDelete: (id: number) => void
}

export const TodoItem: FC<TodoItemProps> = ({
  todo,
  onToggleCompleted,
  onDelete,
}) => {
  if (todo.deleted) {
    return null
  }

  const inlineStyle = {
    textDecoration: todo.completed ? 'line-through' : 'none',
    opacity: todo.completed ? 0.6 : 1,
  } as const

  return (
    <li
      className={`todo-item ${todo.completed ? 'todo-item--completed' : ''}`}
      style={inlineStyle}
    >
      <label>
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggleCompleted(todo.id)}
        />{' '}
        {todo.title}
      </label>
      <button
        type="button"
        className="todo-item__delete"
        onClick={() => onDelete(todo.id)}
      >
        Удалить
      </button>
    </li>
  )
}
