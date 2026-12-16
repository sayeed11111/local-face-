// Demo login only. Everything here runs in the browser, so it can be bypassed:
// real protection needs a server that checks the password and guards the data.
const EMAIL = 'admin@localface.uz'
const PASSWORD_SHA256 = '15c3ede1ceefc37dc7e4f4346d9618d15641530e25bc078a3e6e8f2e79822481'
const SESSION = 'local-face.admin.session'

export async function signIn(email, password) {
  const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(password))
  const hash = Array.from(new Uint8Array(bytes), (b) => b.toString(16).padStart(2, '0')).join('')
  const ok = email.trim().toLowerCase() === EMAIL && hash === PASSWORD_SHA256
  if (ok) sessionStorage.setItem(SESSION, '1')
  return ok
}

export const isSignedIn = () => sessionStorage.getItem(SESSION) === '1'
export const signOut = () => sessionStorage.removeItem(SESSION)
