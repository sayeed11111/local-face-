import { useEffect, useRef } from 'react'
import { useTranslete } from '../hooks/useTranslete'

export default function Modal({ title, onClose, children }) {
  const dialog = useRef(null)
  const { t } = useTranslete()
  useEffect(() => {
    const node = dialog.current
    node.showModal()
    return () => node.close()
  }, [])
  return <dialog ref={dialog} aria-label={title} onCancel={onClose}
    onClick={event => { if (event.target === dialog.current) onClose() }}
    className="m-auto max-h-[90dvh] w-[min(92vw,580px)] rounded-2xl border border-copper-line bg-[#101010] text-white backdrop:bg-black/75">
    <div className="p-5 sm:p-8">
      <div className="mb-6 flex items-center justify-between gap-4">
        <h2 className="text-2xl">{title}</h2>
        <button className="size-10 text-3xl" aria-label={t('Close')} onClick={onClose}>×</button>
      </div>
      {children}
    </div>
  </dialog>
}
