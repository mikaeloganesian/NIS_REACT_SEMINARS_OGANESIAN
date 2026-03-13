import { useState, type FC } from 'react'

interface FinanceWidgetProps {
  theme: 'light' | 'dark'
}

function formatMoney(value: number): string {
  return new Intl.NumberFormat('ru-RU').format(value) + ' ₽'
}

export const FinanceWidget: FC<FinanceWidgetProps> = ({ theme }) => {
  const [balance, setBalance] = useState(12300)
  const [income, setIncome] = useState(45000)
  const [expenses, setExpenses] = useState(32700)

  const containerStyle: React.CSSProperties = {
    padding: '12px',
    borderRadius: 8,
    border: theme === 'light' ? '1px solid #e5e7eb' : '1px solid #1f2937',
    background: theme === 'light' ? '#ffffff' : '#020617',
    color: theme === 'light' ? '#111827' : '#e5e7eb',
  }

  const rowStyle: React.CSSProperties = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    fontSize: '0.875rem',
    marginBottom: 6,
    gap: 8,
  }

  const labelStyle: React.CSSProperties = {
    color: theme === 'light' ? '#6b7280' : '#9ca3af',
  }

  const valueStyle: React.CSSProperties = {
    fontWeight: 600,
    minWidth: 80,
  }

  const inputStyle: React.CSSProperties = {
    width: 100,
    padding: '4px 6px',
    border: '1px solid #d1d5db',
    borderRadius: 4,
    fontSize: '0.875rem',
    textAlign: 'right',
  }

  const parseNumber = (s: string): number => {
    const n = parseInt(s.replace(/\s/g, ''), 10)
    return Number.isNaN(n) ? 0 : n
  }

  return (
    <section style={containerStyle}>
      <h2 style={{ margin: '0 0 8px', fontSize: '1rem' }}>Финансы</h2>
      <div style={rowStyle}>
        <span style={labelStyle}>Баланс:</span>
        <input
          type="text"
          style={inputStyle}
          value={balance === 0 ? '' : balance}
          onChange={(e) => setBalance(parseNumber(e.target.value))}
          placeholder="0"
        />
      </div>
      <div style={rowStyle}>
        <span style={labelStyle}>Доход за месяц:</span>
        <input
          type="text"
          style={inputStyle}
          value={income === 0 ? '' : income}
          onChange={(e) => setIncome(parseNumber(e.target.value))}
          placeholder="0"
        />
      </div>
      <div style={rowStyle}>
        <span style={labelStyle}>Расходы за месяц:</span>
        <input
          type="text"
          style={inputStyle}
          value={expenses === 0 ? '' : expenses}
          onChange={(e) => setExpenses(parseNumber(e.target.value))}
          placeholder="0"
        />
      </div>
      <div style={{ ...rowStyle, marginTop: 8, paddingTop: 8, borderTop: '1px solid #e5e7eb' }}>
        <span style={labelStyle}>Итого (доход − расход):</span>
        <span style={valueStyle}>{formatMoney(income - expenses)}</span>
      </div>
    </section>
  )
}
