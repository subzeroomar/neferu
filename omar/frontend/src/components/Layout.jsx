import { Link } from 'react-router-dom'

export default function Layout({ user, onLogout, children }) {
  return (
    <div className="mx-auto max-w-4xl p-6">
      <header className="mb-6 flex items-center justify-between border-b pb-4">
        <nav className="flex gap-4">
          <Link to="/">Communities</Link>
          <Link to="/auth">{user ? 'Account' : 'Sign in'}</Link>
        </nav>
        {user && (
          <button type="button" onClick={onLogout}>
            Sign out
          </button>
        )}
      </header>
      <main>{children}</main>
    </div>
  )
}