import './App.css'
import { useState } from 'react'
import { Header } from './components/Header'
import { TodoWidget } from './components/TodoWidget'
import { WeatherWidget } from './components/WeatherWidget'
import { FinanceWidget } from './components/FinanceWidget'

function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light')

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))
  }

  return (
    <div className={`app-root app-root--${theme}`}>
      <Header theme={theme} onToggleTheme={toggleTheme} />
      <main className="dashboard">
        <TodoWidget theme={theme} />
        <WeatherWidget theme={theme} />
        <FinanceWidget theme={theme} />
      </main>
    </div>
  )
}

export default App
