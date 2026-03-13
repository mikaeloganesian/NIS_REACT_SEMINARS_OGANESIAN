import type { FC } from 'react'
import { Link } from 'react-router-dom'
import { useAppSelector } from '../hooks'
import { selectUsers } from '../usersSlice'

export const UsersListPage: FC = () => {
  const users = useAppSelector(selectUsers)

  return (
    <section style={{ padding: '8px 24px' }}>
      <h1 style={{ fontSize: '24px', margin: '0 0 12px' }}>Пользователи</h1>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {users.map((user) => (
          <li key={user.id} style={{ marginBottom: '8px' }}>
            <Link to={`/users/${user.id}`}>{user.name}</Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

