import Dropdown from './Dropdown'
import { useTranslete } from '../hooks/useTranslete'

export default function LanguagePicker() {
  const { lang, setLang } = useTranslete()
  return <Dropdown label="EN" options={['EN', 'RU']} value={lang.toUpperCase()}
    className="[&>div]:right-0" onChange={value => setLang(value.toLowerCase())} />
}
