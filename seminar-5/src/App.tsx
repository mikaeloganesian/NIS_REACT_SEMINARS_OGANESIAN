import './App.css'
import { Routes, Route, Link } from 'react-router-dom'
import { UsersListPage } from './pages/UsersListPage'
import { UserDetailPage } from './pages/UserDetailPage'

function App() {
  return (
    <div>
      <header
        style={{
          padding: '8px 24px',
          borderBottom: '1px solid #e5e7eb',
          marginBottom: '8px',
        }}
      >
        <Link
          to="/"
          style={{
            textDecoration: 'none',
            fontWeight: 600,
            fontSize: '16px',
            color: 'inherit',
          }}
        >
          Список пользователей
        </Link>
      </header>
      <Routes>
        <Route path="/" element={<UsersListPage />} />
        <Route path="/users/:id" element={<UserDetailPage />} />
      </Routes>
    </div>
  )
}

export default App
