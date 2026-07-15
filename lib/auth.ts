const AUTH_KEY = 'ephoria_admin_auth'

const validUsers = [
  { username: 'admin', password: 'admin123' },
]

export function login(username: string, password: string): boolean {
  const user = validUsers.find((u) => u.username === username && u.password === password)
  if (user) {
    localStorage.setItem(AUTH_KEY, JSON.stringify({ username, loggedInAt: Date.now() }))
    return true
  }
  return false
}

export function logout(): void {
  localStorage.removeItem(AUTH_KEY)
}

export function isLoggedIn(): boolean {
  if (typeof window === 'undefined') return false
  return !!localStorage.getItem(AUTH_KEY)
}
