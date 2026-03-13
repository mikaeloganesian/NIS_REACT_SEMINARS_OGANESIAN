import type { FC } from 'react'

interface WeatherWidgetProps {
  theme: 'light' | 'dark'
}

export const WeatherWidget: FC<WeatherWidgetProps> = ({ theme }) => {
  const containerClass =
    theme === 'light'
      ? 'p-3 rounded-lg border border-slate-200 bg-sky-50'
      : 'p-3 rounded-lg border border-slate-700 bg-slate-800 text-slate-100'

  return (
    <section className={containerClass}>
      <h2 className="text-sm font-semibold mb-1">Погода</h2>
      <div className="flex items-center gap-3">
        <div className="flex flex-col">
          <span className="text-lg font-bold">+18°C</span>
          <span className="text-xs text-slate-500">
            Москва, облачно
          </span>
        </div>
        <span className="ml-auto text-2xl">☁️</span>
      </div>
    </section>
  )
}
