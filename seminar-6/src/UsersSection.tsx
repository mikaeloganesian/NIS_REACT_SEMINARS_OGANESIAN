import { useState, useRef, useEffect, type FC } from 'react'
import {
  useGetUsersQuery,
  useAddUserMutation,
  useUpdateUserMutation,
  type ApiUser,
} from './api/usersApi'
import { axiosClient } from './axiosClient'

export const UsersSection: FC = () => {
  const { data: users, isLoading, isError, refetch } = useGetUsersQuery()
  const [addUser] = useAddUserMutation()
  const [updateUser] = useUpdateUserMutation()

  const [newName, setNewName] = useState('')
  const [newEmail, setNewEmail] = useState('')

  const [newErrors, setNewErrors] = useState<{ name?: string; email?: string }>({})

  const [editId, setEditId] = useState<number | null>(null)
  const [editName, setEditName] = useState('')
  const [editEmail, setEditEmail] = useState('')

  const [editErrors, setEditErrors] = useState<{ name?: string; email?: string }>({})

  const abortControllerRef = useRef<AbortController | null>(null)
  const [axiosLoading, setAxiosLoading] = useState(false)
  const [axiosUsers, setAxiosUsers] = useState<ApiUser[] | null>(null)

  const validate = (name: string, email: string) => {
    const errors: { name?: string; email?: string } = {}
    if (!name.trim()) {
      errors.name = 'Имя обязательно'
    }
    const trimmedEmail = email.trim()
    if (!trimmedEmail) {
      errors.email = 'Email обязателен'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      errors.email = 'Некорректный email'
    }
    return errors
  }

  const handleCreate = async (event: React.FormEvent) => {
    event.preventDefault()
    const errors = validate(newName, newEmail)
    setNewErrors(errors)
    if (errors.name || errors.email) return
    await addUser({ name: newName.trim(), email: newEmail.trim() }).unwrap()
    setNewName('')
    setNewEmail('')
    setNewErrors({})
    refetch()
  }

  const startEdit = (user: ApiUser) => {
    setEditId(user.id)
    setEditName(user.name)
    setEditEmail(user.email)
    setEditErrors({})
  }

  const handleUpdate = async (event: React.FormEvent) => {
    event.preventDefault()
    if (editId == null) return
    const errors = validate(editName, editEmail)
    setEditErrors(errors)
    if (errors.name || errors.email) return
    await updateUser({
      id: editId,
      name: editName.trim(),
      email: editEmail.trim(),
    }).unwrap()
    setEditId(null)
    refetch()
  }

  const loadWithAxios = async () => {
    const controller = new AbortController()
    abortControllerRef.current = controller
    setAxiosLoading(true)
    setAxiosUsers(null)
    try {
      const response = await axiosClient.get<ApiUser[]>('/users', {
        signal: controller.signal,
      })
      setAxiosUsers(response.data)
    } catch {
    } finally {
      setAxiosLoading(false)
      abortControllerRef.current = null
    }
  }

  const cancelAxios = () => {
    abortControllerRef.current?.abort()
  }

  useEffect(() => {
    if (!newErrors.name && !newErrors.email) return
    const timeoutId = window.setTimeout(() => {
      setNewErrors({})
    }, 3000)
    return () => window.clearTimeout(timeoutId)
  }, [newErrors])

  useEffect(() => {
    if (!editErrors.name && !editErrors.email) return
    const timeoutId = window.setTimeout(() => {
      setEditErrors({})
    }, 3000)
    return () => window.clearTimeout(timeoutId)
  }, [editErrors])

  return (
    <main style={{ padding: '16px', textAlign: 'left' }}>
      <h1 style={{ fontSize: '24px', marginBottom: '8px' }}>Пользователи (RTK Query)</h1>

      {isLoading && <p>Загрузка...</p>}
      {isError && <p>Ошибка при загрузке.</p>}

      <ul style={{ listStyle: 'none', padding: 0, marginBottom: '16px' }}>
        {users?.map((user) => (
          <li
            key={user.id}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              marginBottom: '6px',
            }}
          >
            <span>
              <strong>{user.name}</strong> — {user.email}
            </span>
            <button type="button" onClick={() => startEdit(user)}>
              Редактировать
            </button>
          </li>
        ))}
      </ul>

      <section style={{ marginBottom: '16px' }}>
        <h2 style={{ fontSize: '18px' }}>Добавить пользователя</h2>
        <form onSubmit={handleCreate}>
          <div style={{ position: 'relative', display: 'inline-block', marginRight: '8px' }}>
            <input
              type="text"
              placeholder="Имя"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
            />
            {newErrors.name && (
              <div
                style={{
                  position: 'absolute',
                  top: '-32px',
                  left: 0,
                  background: '#fee2e2',
                  color: '#b91c1c',
                  padding: '4px 8px',
                  borderRadius: 6,
                  fontSize: '12px',
                  whiteSpace: 'nowrap',
                  boxShadow: '0 2px 6px rgba(0,0,0,0.15)',
                  animation: 'validationFadeOut 3s forwards',
                }}
              >
                {newErrors.name}
              </div>
            )}
          </div>
          <div style={{ position: 'relative', display: 'inline-block', marginRight: '8px' }}>
            <input
              type="email"
              placeholder="Email"
              value={newEmail}
              onChange={(e) => setNewEmail(e.target.value)}
            />
            {newErrors.email && (
              <div
                style={{
                  position: 'absolute',
                  top: '-32px',
                  left: 0,
                  background: '#fee2e2',
                  color: '#b91c1c',
                  padding: '4px 8px',
                  borderRadius: 6,
                  fontSize: '12px',
                  whiteSpace: 'nowrap',
                  boxShadow: '0 2px 6px rgba(0,0,0,0.15)',
                  animation: 'validationFadeOut 3s forwards',
                }}
              >
                {newErrors.email}
              </div>
            )}
          </div>
          <button type="submit">Создать</button>
        </form>
      </section>

      {editId != null && (
        <section style={{ marginBottom: '16px' }}>
          <h2 style={{ fontSize: '18px' }}>Редактировать пользователя #{editId}</h2>
          <form onSubmit={handleUpdate}>
            <div style={{ position: 'relative', display: 'inline-block', marginRight: '8px' }}>
              <input
                type="text"
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
              />
              {editErrors.name && (
                <div
                  style={{
                    position: 'absolute',
                    top: '-32px',
                    left: 0,
                    background: '#fee2e2',
                    color: '#b91c1c',
                    padding: '4px 8px',
                    borderRadius: 6,
                    fontSize: '12px',
                    whiteSpace: 'nowrap',
                    boxShadow: '0 2px 6px rgba(0,0,0,0.15)',
                    animation: 'validationFadeOut 3s forwards',
                  }}
                >
                  {editErrors.name}
                </div>
              )}
            </div>
            <div style={{ position: 'relative', display: 'inline-block', marginRight: '8px' }}>
              <input
                type="email"
                value={editEmail}
                onChange={(e) => setEditEmail(e.target.value)}
              />
              {editErrors.email && (
                <div
                  style={{
                    position: 'absolute',
                    top: '-32px',
                    left: 0,
                    background: '#fee2e2',
                    color: '#b91c1c',
                    padding: '4px 8px',
                    borderRadius: 6,
                    fontSize: '12px',
                    whiteSpace: 'nowrap',
                    boxShadow: '0 2px 6px rgba(0,0,0,0.15)',
                    animation: 'validationFadeOut 3s forwards',
                  }}
                >
                  {editErrors.email}
                </div>
              )}
            </div>
            <button type="submit">Сохранить</button>
          </form>
        </section>
      )}

      <section>
        <h2 style={{ fontSize: '18px' }}>Axios + AbortController</h2>
        <button type="button" onClick={loadWithAxios} disabled={axiosLoading}>
          Загрузить через Axios
        </button>
        <button
          type="button"
          onClick={cancelAxios}
          disabled={!axiosLoading}
          style={{ marginLeft: '8px' }}
        >
          Отменить загрузку
        </button>

        {axiosLoading && <p>Загрузка (Axios)...</p>}
        {axiosUsers && (
          <ul style={{ listStyle: 'none', padding: 0, marginTop: '8px' }}>
            {axiosUsers.slice(0, 5).map((user) => (
              <li key={user.id}>
                {user.name} — {user.email}
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  )
}

