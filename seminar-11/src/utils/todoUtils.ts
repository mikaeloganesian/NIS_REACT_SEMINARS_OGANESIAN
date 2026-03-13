import type { Todo } from '../components/TodoTypes'

export function toggleTodoCompleted(todo: Todo): Todo {
  return { ...todo, completed: !todo.completed }
}

export async function fakeSaveTodo(todo: Todo): Promise<Todo> {
  return new Promise((resolve) => {
    setTimeout(() => resolve(todo), 10)
  })
}
