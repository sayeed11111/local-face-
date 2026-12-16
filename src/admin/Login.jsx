import { useState } from 'react'
import { Link } from 'react-router-dom'
import logo from '../assets/logo.svg'
import { signIn } from './auth.js'
import { input } from './ui.js'

export default function Login({ onSignIn }) {
  const [error, setError] = useState('')

  const submit = async (e) => {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    if (await signIn(form.get('email'), form.get('password'))) onSignIn()
    else setError('Wrong email or password')
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#0b0a09] p-5 text-white">
      <form onSubmit={submit} className="w-full max-w-md space-y-5 rounded-2xl border border-accent/30 bg-[#151310] p-8">
        <img src={logo} alt="Local Face" width="172" height="27" className="mx-auto" />
        <p className="text-center text-xs tracking-[4px] text-gray-500">ADMINISTRATION</p>
        <label className="block text-sm text-gray-400">
          Email
          <input name="email" type="email" required autoComplete="username" className={`${input} mt-2`} />
        </label>
        <label className="block text-sm text-gray-400">
          Password
          <input name="password" type="password" required autoComplete="current-password" className={`${input} mt-2`} />
        </label>
        {error && <p role="alert" className="text-sm text-red-400">{error}</p>}
        <button className="w-full rounded-lg bg-accent py-3 font-semibold">SIGN IN</button>
        <Link to="/" className="block text-center text-sm text-gray-500 hover:text-white">← Back to the site</Link>
      </form>
    </main>
  )
}
