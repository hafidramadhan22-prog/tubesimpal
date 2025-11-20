import { useState } from 'react'
import api from '../api/client'
import { useNavigate } from 'react-router-dom'

export default function Login() {
  const [tab, setTab] = useState('login')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [msg, setMsg] = useState('')
  const navigate = useNavigate()

  async function submit(e) {
    e.preventDefault()
    try {
      if (tab === 'login') {
        const { data } = await api.post('/auth/login', { email, password })
        localStorage.setItem('token', data.token)
        localStorage.setItem('user', JSON.stringify(data.user))
        navigate('/new')
      } else {
        if (password !== confirm) { setMsg('Konfirmasi password tidak cocok'); return }
        const { data } = await api.post('/auth/register', { name, email, password })
        localStorage.setItem('token', data.token)
        localStorage.setItem('user', JSON.stringify(data.user))
        navigate('/new')
      }
    } catch (e) {
      setMsg(e.response?.data?.message || 'Terjadi kesalahan')
    }
  }

  return (
    <div className="max-w-md mx-auto">
      <div className="text-center mb-6">
        <div className="w-16 h-16 mx-auto rounded-full bg-yellow-300 grid place-items-center text-2xl">🍌</div>
        <h1 className="text-2xl font-bold mt-3">Selamat Datang di Pisang</h1>
        <p className="text-gray-600">Pisah Uang - Patungan jadi mudah</p>
      </div>
      <div className="card p-6">
        <div className="flex gap-2 mb-4">
          <button className={`btn flex-1 ${tab==='login'?'bg-gray-100':'bg-white border'}`} onClick={()=>setTab('login')}>Login</button>
          <button className={`btn flex-1 ${tab==='signup'?'bg-gray-100':'bg-white border'}`} onClick={()=>setTab('signup')}>Sign Up</button>
        </div>
        {msg && <div className="mb-3 text-sm text-red-600">{msg}</div>}
        <form onSubmit={submit} className="space-y-3">
          {tab==='signup' && (
            <div>
              <label className="label">Nama</label>
              <input className="input" value={name} onChange={e=>setName(e.target.value)} placeholder="Nama" />
            </div>
          )}
          <div>
            <label className="label">Email</label>
            <input className="input" type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="nama@email.com" />
          </div>
          <div>
            <label className="label">Password</label>
            <input className="input" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
          </div>
          {tab==='signup' && (
            <div>
              <label className="label">Konfirmasi Password</label>
              <input className="input" type="password" value={confirm} onChange={e=>setConfirm(e.target.value)} />
            </div>
          )}
          <button className={`btn ${tab==='login'?'btn-primary':'btn-success'} w-full`} type="submit">{tab==='login'?'Login':'Buat Akun'}</button>
        </form>
      </div>
    </div>
  )
}