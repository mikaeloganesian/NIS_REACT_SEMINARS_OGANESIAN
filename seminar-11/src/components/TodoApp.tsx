import React from 'react'
import type { Todo } from './TodoTypes'
import { TodoItem } from './TodoItem'
import { TodoInput } from './TodoInput'

interface TodoAppState {
  todos: Todo[]
  currentTaskTitle: string | null
}

export class TodoApp extends React.Component<unknown, TodoAppState> {
  state: TodoAppState = {
    todos: [
      { id: 1, title: 'Изучить React', completed: false },
      { id: 2, title: 'Сделать ToDo-лист', completed: false },
    ],
    currentTaskTitle: 'Изучить React',
  }

  private previousTaskTitleRef = React.createRef<string | null>()
  private nextId = 3

  componentDidUpdate(_: unknown, prevState: TodoAppState) {
    if (prevState.currentTaskTitle !== this.state.currentTaskTitle) {
      this.previousTaskTitleRef.current = prevState.currentTaskTitle
    }
  }

  handleAddTodo = (title: string) => {
    const newTodo: Todo = {
      id: this.nextId++,
      title,
      completed: false,
    }

    this.setState((prev) => ({
      todos: [...prev.todos, newTodo],
      currentTaskTitle: title,
    }))
  }

  handleToggleCompleted = (id: number) => {
    this.setState((prev) => ({
      todos: prev.todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
      currentTaskTitle: prev.currentTaskTitle,
    }))
  }

  handleDelete = (id: number) => {
    this.setState((prev) => ({
      todos: prev.todos.map((todo) =>
        todo.id === id ? { ...todo, deleted: true } : todo,
      ),
      currentTaskTitle:
        prev.currentTaskTitle &&
        prev.todos.find((t) => t.id === id)?.title === prev.currentTaskTitle
          ? null
          : prev.currentTaskTitle,
    }))
  }

  render() {
    const { todos, currentTaskTitle } = this.state
    const previousTaskTitle = this.previousTaskTitleRef.current ?? null

    return (
      <div className="todo-app">
        <h1>Список задач</h1>

        <TodoInput
          onAdd={this.handleAddTodo}
          currentTaskTitle={currentTaskTitle}
          previousTaskTitle={previousTaskTitle}
        />

        <ul className="todo-list">
          {todos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggleCompleted={this.handleToggleCompleted}
              onDelete={this.handleDelete}
            />
          ))}
        </ul>
      </div>
    )
  }
}
