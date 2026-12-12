import { useState } from 'react'
import { emptyAddress, fields } from '../data/checkout'

const storageKey = 'local-face.addresses.v1'
function readBook() {
  try {
    return JSON.parse(localStorage.getItem(storageKey)).filter(a =>
      a.id && fields.every(([key]) => typeof a[key] === 'string'))
  } catch { return [] }
}

export function useAddressBook() {
  const [book, setBook] = useState(readBook)
  const [address, setAddress] = useState(book[0] || emptyAddress)
  const [remember, setRemember] = useState(false)
  const [error, setError] = useState('')
  function write(next) {
    try {
      localStorage.setItem(storageKey, JSON.stringify(next))
      setBook(next)
      setError('')
      return true
    } catch {
      setError('Storage unavailable')
      return false
    }
  }
  function select(id) {
    setAddress(book.find(a => a.id === id) || emptyAddress)
    setRemember(false)
    setError('')
  }
  function remove() {
    if (write(book.filter(a => a.id !== address.id))) select('')
  }
  function confirm() {
    const clean = Object.fromEntries(fields.map(([key]) => [key,address[key].trim()]))
    if (!remember) {
      setAddress({ ...address, ...clean })
      return true
    }
    const entry = { ...clean, id: address.id || crypto.randomUUID() }
    if (!write([entry, ...book.filter(a => a.id !== entry.id)])) return false
    setAddress(entry)
    setRemember(false)
    return true
  }
  return { book, address, setAddress, select, remove, remember, setRemember, confirm, error }
}
