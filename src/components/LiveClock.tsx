import { useEffect, useState } from 'react'

/** Hora local de Ciudad de México, actualizada cada 30 s. */
export function LiveClock({ className = '' }: { className?: string }) {
  const format = () =>
    new Intl.DateTimeFormat('es-MX', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'America/Mexico_City' }).format(new Date())
  const [time, setTime] = useState(format)
  useEffect(() => {
    const id = window.setInterval(() => setTime(format()), 30000)
    return () => window.clearInterval(id)
  }, [])
  return (
    <time className={`tabular-nums ${className}`} dateTime={time}>
      {time} <span className="opacity-60">GMT-6</span>
    </time>
  )
}
