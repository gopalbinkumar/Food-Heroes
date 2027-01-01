import { useEffect, useState } from 'react'
import CustomerApp from './roles/customer/pages/CustomerApp'
import AdminDashboard from './roles/admin/pages/AdminDashboard'
import SuperAdminDashboard from './roles/superadmin/pages/SuperAdminDashboard'
import AuthPage from './shared/auth/AuthPage'
import './role-switch.css'

export type Role = 'user' | 'admin' | 'superadmin'
type Route = 'customer' | 'admin' | 'superadmin'
const routeFromPath = (): Route => location.hash.startsWith('#/superadmin') ? 'superadmin' : location.hash.startsWith('#/admin') ? 'admin' : 'customer'

export default function App() {
  const [signedIn, setSignedIn] = useState(false)
  const [authOpen, setAuthOpen] = useState(false)
  const [route, setRoute] = useState<Route>(routeFromPath)
  useEffect(() => { const onHash = () => setRoute(routeFromPath()); addEventListener('hashchange', onHash); return () => removeEventListener('hashchange', onHash) }, [])
  function navigate(next: Route) { location.hash = next === 'customer' ? '/' : `/${next}`; setRoute(next); window.scrollTo(0, 0) }
  return <>
    <div className="demo-switch" aria-label="Navigasi tampilan demo">
      <span>DEMO</span>
      <select value={route} onChange={event => navigate(event.target.value as Route)} aria-label="Buka halaman peran">
        <option value="customer">Customer</option><option value="admin">Admin toko</option><option value="superadmin">Superadmin</option>
      </select>
      {signedIn && <button onClick={() => { setSignedIn(false); navigate('customer') }}>Keluar</button>}
    </div>
    {route === 'admin' ? <AdminDashboard /> : route === 'superadmin' ? <SuperAdminDashboard /> : <><CustomerApp signedIn={signedIn} onLogin={() => setAuthOpen(true)} />{authOpen && <div className="auth-overlay"><AuthPage onComplete={() => { setSignedIn(true); setAuthOpen(false) }} onClose={() => setAuthOpen(false)} /></div>}</>}
  </>
}
