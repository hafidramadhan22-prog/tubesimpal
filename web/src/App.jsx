import { Outlet, Link, useNavigate } from 'react-router-dom'

export default function App() {
  const navigate = useNavigate()
  const user = JSON.parse(localStorage.getItem('user') || 'null')
  return (
    <div className="max-w-6xl mx-auto px-6 py-6">
      <header className="flex items-center justify-between mb-8">
        <Link to="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-yellow-300 grid place-items-center">🍌</div>
          <div>
            <div className="font-bold">Pisang</div>
            <div className="text-sm text-gray-500">Pisah Uang</div>
          </div>
        </Link>
        <div className="flex items-center gap-3">
          {user && <span className="text-sm text-gray-700">Halo, {user.name}</span>}
          {user ? (
            <button className="btn" onClick={() => { localStorage.clear(); navigate('/') }}>Logout</button>
          ) : null}
        </div>
      </header>
      <Outlet />
    </div>
  )
}