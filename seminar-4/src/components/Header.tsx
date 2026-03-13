import type { FC } from 'react'
import styles from './Header.module.scss'

interface HeaderProps {
  theme: 'light' | 'dark'
  onToggleTheme: () => void
}

export const Header: FC<HeaderProps> = ({ theme, onToggleTheme }) => {
  return (
    <header className={`${styles.header} ${theme === 'dark' ? styles.headerDark : ''}`}>
      <div className={styles.title}>ToDo</div>
      <button
        type="button"
        className={`${styles.themeToggle} ${theme === 'dark' ? styles.themeToggleDark : ''}`}
        onClick={onToggleTheme}
      >
        Тема: {theme === 'light' ? 'Светлая' : 'Тёмная'}
      </button>
    </header>
  )
}

