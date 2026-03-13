import type { FC } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useState } from 'react'
import { useAppDispatch, useAppSelector } from '../hooks'
import { selectUserById, updateUserName } from '../usersSlice'

export const UserDetailPage: FC = () => {
  const params = useParams()
  const userId = params.id ?? ''

  const user = useAppSelector(selectUserById(userId))
  const dispatch = useAppDispatch()

  const [name, setName] = useState(user?.name ?? '')

  if (!user) {
    return (
      <section style={{ padding: '16px' }}>
        <p>Пользователь не найден.</p>
        <Link to="/">Назад к списку</Link>
      </section>
    )
  }

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault()
    const trimmed = name.trim()
    if (!trimmed) return
    dispatch(updateUserName({ id: user.id, name: trimmed }))
  }

  return (
    <section style={{ padding: '16px' }}>
      <h1>Пользователь {user.id}</h1>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '8px' }}>
          <label>
            Имя:{' '}
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </label>
        </div>
        <button type="submit">Сохранить</button>
      </form>
      <p style={{ marginTop: '12px' }}>
        <Link to="/">← Назад к списку</Link>
      </p>
    </section>
  )
}

