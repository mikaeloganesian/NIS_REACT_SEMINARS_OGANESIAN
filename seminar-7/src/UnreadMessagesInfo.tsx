import { useEffect, useState, type FC } from 'react'

function getRandomInt(min: number, max: number): number {
  const low = Math.ceil(min)
  const high = Math.floor(max)
  return Math.floor(Math.random() * (high - low + 1)) + low
}

function formatRussianPlural(n: number, one: string, few: string, many: string): string {
  const mod10 = n % 10
  const mod100 = n % 100

  if (mod10 === 1 && mod100 !== 11) return one
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few
  return many
}

function formatShortDate(date: Date): string {
  return date.toLocaleString('ru-RU', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  })
}

export const UnreadMessagesInfo: FC = () => {
  const [count, setCount] = useState<number | null>(null)
  const [lastDate] = useState(() => new Date())

  useEffect(() => {
    setCount(getRandomInt(1, 10))
  }, [])

  if (count === null) {
    return null
  }

  const noun = formatRussianPlural(
    count,
    'непрочитанное сообщение',
    'непрочитанных сообщения',
    'непрочитанных сообщений',
  )
  const shortDate = formatShortDate(lastDate)

  return (
    <p>
      У вас {count} {noun} ({shortDate})
    </p>
  )
}

