import { Link } from 'react-router-dom'

export default function Layout({ user, onLogout, children }) {
  return (
    <div className="mx-auto max-w-4xl p-6">
      <header className="mb-6 flex items-center justify-between border-b border-neferu-gold/40 pb-4">
        <div className="flex items-center gap-6">
          <Link to="/" className="flex items-center gap-2">
            <img src="/neferu-logo.webp" alt="Neferu" className="h-10 w-auto" />
          </Link>
          <nav className="flex gap-4 text-sm font-semibold text-neferu-blue">
            <Link to="/" className="hover:text-neferu-terracotta">Communities</Link>
            <Link to="/auth" className="hover:text-neferu-terracotta">{user ? 'Account' : 'Sign in'}</Link>
          </nav>
        </div>
        {user && (
          <button
            type="button"
            onClick={onLogout}
            className="rounded border border-neferu-terracotta px-3 py-1 text-sm font-medium text-neferu-terracotta hover:bg-neferu-terracotta hover:text-white"
          >
            Sign out
          </button>
        )}
      </header>
      <main>{children}</main>
    </div>
  )
}