import { describe, it, expect } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { TodoApp } from './TodoApp'

describe('TodoApp component', () => {
  it('renders initial todos and allows adding a new one', async () => {
    const user = userEvent.setup()
    render(<TodoApp />)

    const list = screen.getByRole('list')
    expect(within(list).getByText('Изучить React')).toBeInTheDocument()

    const input = screen.getByPlaceholderText('Новая задача...')
    const addButton = screen.getByRole('button', { name: /добавить/i })

    await user.type(input, 'Новая тестовая задача')
    await user.click(addButton)

    expect(within(list).getByText('Новая тестовая задача')).toBeInTheDocument()
  })
})
