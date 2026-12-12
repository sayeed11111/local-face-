import { fields, shipping, addressText } from '../data/checkout'
import { useTranslete } from '../hooks/useTranslete'

export default function DeliveryForm({ addresses, delivery, setDelivery, note, setNote, feeFor }) {
  const { t, money } = useTranslete()
  const { book, address, setAddress, select, remove, remember, setRemember, error } = addresses
  return <>
    <h2>{t('Delivery address')}</h2>
    {!!book.length && <div className="my-5 flex items-center gap-4">
      <select className="field min-w-0 flex-1" aria-label={t('Saved addresses')}
        value={address.id || ''} onChange={e => select(e.target.value)}>
        <option value="">{t('New address')}</option>
        {book.map(entry => <option key={entry.id} value={entry.id}>{entry.name} · {addressText(entry)}</option>)}
      </select>
      {address.id && <button className="edit-link" type="button" onClick={remove}>{t('Delete address')}</button>}
    </div>}
    <div className="mt-6 grid gap-5 sm:grid-cols-2">
      {fields.map(([key,label,auto,optional]) => <label key={key} className={key === 'street' ? 'sm:col-span-2' : ''}>
        {t(label)}{optional && <small className="text-neutral-400"> · {t('optional')}</small>}
        <input className="field mt-2" name={key} autoComplete={auto} required={!optional}
          type={key === 'phone' ? 'tel' : 'text'} maxLength={key === 'phone' ? 24 : 100}
          value={address[key]} onChange={event => {
            event.target.setCustomValidity('')
            setAddress({ ...address, [key]: event.target.value })
          }} />
      </label>)}
    </div>
    <label className="my-5 flex items-center gap-3 text-sm">
      <input type="checkbox" checked={remember} onChange={e => setRemember(e.target.checked)} />
      {t(address.id ? 'Update saved address' : 'Save address on this device')}
    </label>
    {error && <p role="alert">{t(error)}</p>}
    <label>{t('Courier instructions')} <small className="text-neutral-400">· {t('optional')}</small>
      <textarea className="field mt-2" rows="2" maxLength={250} value={note} onChange={e => setNote(e.target.value)} />
    </label>
    <h2 className="mt-9">{t('Shipping method')}</h2>
    {shipping.map(({ name, eta }, i) => <label key={name} className="choice">
      <input type="radio" name="delivery" checked={delivery === i} onChange={() => setDelivery(i)} />
      <span className="grow">{t(name)}<small className="block text-neutral-400">{t(eta)}</small></span>
      <span>{feeFor(i) ? money(feeFor(i)) : t('Free')}</span>
    </label>)}
  </>
}
