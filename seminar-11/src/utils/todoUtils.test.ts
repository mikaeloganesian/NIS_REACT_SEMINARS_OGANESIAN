import { describe, it, expect } from 'vitest'
import type { Todo } from '../components/TodoTypes'
import { toggleTodoCompleted, fakeSaveTodo } from './todoUtils'

describe('toggleTodoCompleted', () => {
  it('should toggle completed flag (sync)', () => {
    const todo: Todo = { id: 1, title: 'Test', completed: false }
    const result = toggleTodoCompleted(todo)
    expect(result.completed).toBe(true)
    const result2 = toggleTodoCompleted(result)
    expect(result2.completed).toBe(false)
  })
})

describe('fakeSaveTodo', () => {
  it('should resolve with same todo (async)', async () => {
    const todo: Todo = { id: 1, title: 'Async', completed: false }
    const saved = await fakeSaveTodo(todo)
    expect(saved).toEqual(todo)
  })
})
