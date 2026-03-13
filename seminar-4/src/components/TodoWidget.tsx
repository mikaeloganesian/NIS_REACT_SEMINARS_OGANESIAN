import { useState, type FC } from 'react'
import styled from 'styled-components'

interface Todo {
  id: number
  title: string
  completed: boolean
}

interface TodoWidgetProps {
  theme: 'light' | 'dark'
}

const Wrapper = styled.section<{ $theme: 'light' | 'dark' }>`
  padding: 12px;
  border-radius: 8px;
  border: 1px solid ${(props) => (props.$theme === 'light' ? '#e5e7eb' : '#1f2937')};
  background: ${(props) => (props.$theme === 'light' ? '#ffffff' : '#020617')};
`

const Title = styled.h2`
  margin: 0 0 8px;
  font-size: 1rem;
`

const List = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
`

const Item = styled.li<{ $completed: boolean; $theme: 'light' | 'dark' }>`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 6px 8px;
  border-radius: 4px;
  background: ${(props) => (props.$theme === 'light' ? '#ffffff' : '#0b1120')};
  text-decoration: ${(props) => (props.$completed ? 'line-through' : 'none')};
  opacity: ${(props) => (props.$completed ? 0.6 : 1)};
`

const AddRow = styled.div`
  display: flex;
  gap: 6px;
  margin-top: 8px;
`

const Input = styled.input`
  flex: 1;
  padding: 4px 6px;
  border-radius: 4px;
  border: 1px solid #d1d5db;
`

const Button = styled.button<{ $theme: 'light' | 'dark' }>`
  padding: 4px 8px;
  border-radius: 4px;
  border: 1px solid ${(props) => (props.$theme === 'light' ? '#d1d5db' : '#4b5563')};
  background: ${(props) => (props.$theme === 'light' ? '#f3f4f6' : '#111827')};
  cursor: pointer;
`

export const TodoWidget: FC<TodoWidgetProps> = ({ theme }) => {
  const [todos, setTodos] = useState<Todo[]>([
    { id: 1, title: 'Сделать задачу 1', completed: false },
  ])
  const [value, setValue] = useState('')

  const handleAdd = () => {
    const trimmed = value.trim()
    if (!trimmed) return
    setTodos((prev) => [
      ...prev,
      { id: Date.now(), title: trimmed, completed: false },
    ])
    setValue('')
  }

  const toggleCompleted = (id: number) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    )
  }

  return (
    <Wrapper $theme={theme}>
      <Title>To-Do</Title>
      <List>
        {todos.map((todo) => (
          <Item key={todo.id} $completed={todo.completed} $theme={theme}>
            <span>{todo.title}</span>
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggleCompleted(todo.id)}
            />
          </Item>
        ))}
      </List>
      <AddRow>
        <Input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Новая задача..."
        />
        <Button type="button" onClick={handleAdd} $theme={theme}>
          Добавить
        </Button>
      </AddRow>
    </Wrapper>
  )
}

