import { useEffect, useRef } from 'react'
import { useTranslete } from '../hooks/useTranslete'

export default function Dropdown({ label, options, value, onChange, className = '' }) {
  const { t } = useTranslete()
  const ref = useRef(null)
  useEffect(() => {
    const close = e => {
      if (!ref.current?.contains(e.target)) ref.current.open = false
    }
    document.addEventListener('pointerdown', close)
    return () => document.removeEventListener('pointerdown', close)
  }, [])
  function dismiss() {
    ref.current.open = false
    ref.current.querySelector('summary').focus()
  }
  return <details ref={ref} className={'drop relative ' + className}
    onKeyDown={e => { if (e.key === 'Escape') dismiss() }}
    onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) e.currentTarget.open = false }}>
    <summary className="flex cursor-pointer list-none items-center gap-2 py-2 md:gap-4" aria-label={t(label) + ' · ' + t(value)}>{t(value === options[0] ? label : value)}</summary>
    <div className="absolute top-full z-10 w-max min-w-full rounded-xl border border-[#58321e] bg-[#141312] p-1.5 shadow-xl">{options.map(option => <button className="block w-full rounded-lg px-3 py-2.5 text-left hover:bg-[#29221e] aria-pressed:bg-[#392217] aria-pressed:text-orange-300" key={option} type="button" aria-pressed={value === option}
      onClick={() => { onChange(option); dismiss() }}>{t(option)}</button>)}</div>
  </details>
}
