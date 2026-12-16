import { card, input } from './ui.js'

export default function Settings({ state, setState }) {
  const set = (key, value) => setState((s) => ({ ...s, settings: { ...s.settings, [key]: value } }))
  return (
    <div className={`${card} max-w-md space-y-5`}>
      <label className="block text-sm text-gray-400">
        Admin name
        <input value={state.settings.admin} onChange={(e) => set('admin', e.target.value)} className={`${input} mt-2`} />
      </label>
      <label className="block text-sm text-gray-400">
        Low stock warning at
        <input type="number" min="0" value={state.settings.lowStock} onChange={(e) => set('lowStock', Number(e.target.value))} className={`${input} mt-2`} />
      </label>
    </div>
  )
}
