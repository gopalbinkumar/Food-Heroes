import { useState, type FormEvent } from 'react'
import { ArrowRight, Eye, EyeOff, LockKeyhole, Mail, ShieldCheck, UserRound, X } from 'lucide-react'
import './auth.css'

export default function AuthPage({ onComplete, onClose }: { onComplete: () => void; onClose: () => void }) {
  const [mode, setMode] = useState<'login' | 'register'>('login')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [visible, setVisible] = useState(false)
  const [error, setError] = useState('')
  function switchMode(next: 'login' | 'register') { setMode(next); setError(''); setPassword(''); setConfirm('') }
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (mode === 'register') {
      if (name.trim().length < 2) return setError('Nama minimal 2 karakter.')
      if (password.length < 8) return setError('Kata sandi minimal 8 karakter.')
      if (password !== confirm) return setError('Konfirmasi kata sandi tidak sama.')
    }
    if (!email.includes('@')) return setError('Masukkan alamat email yang valid.')
    if (!password) return setError('Masukkan kata sandi.')
    setError('')
    onComplete()
  }
  return <main className="auth-page">
    <div className="auth-left"><div className="auth-left-inner"><div className="auth-logo"><img src="/icons/food-heroes-logo.png" alt="" /><strong>food<span>heroes</span></strong></div><div className="auth-hero"><span className="auth-tag">✦ SELAMAT DATANG</span><h1>Makanan favoritmu,<br/><em>lebih mudah</em> didapat.</h1><p>Temukan pilihan makanan dari koperasi dan kantin di sekitarmu. Pesan, bayar, lalu nikmati.</p><div className="auth-benefit"><ShieldCheck size={20}/><span>Akun baru otomatis terdaftar sebagai pembeli</span></div></div><small className="auth-copyright">© 2027 Food Heroes • Save Food, Save Money, Save Earth!</small></div></div>
    <div className="auth-right"><div className="auth-card"><button className="auth-close" onClick={onClose} aria-label="Kembali ke katalog"><X size={20}/></button><div className="auth-mobile-brand"><img src="/icons/food-heroes-logo.png" alt="" /><strong>food<span>heroes</span></strong></div><span className="auth-eyebrow">{mode === 'login' ? 'SELAMAT DATANG KEMBALI' : 'MULAI SEKARANG'}</span><h2>{mode === 'login' ? 'Masuk ke akunmu' : 'Buat akun baru'}</h2><p>{mode === 'login' ? 'Masuk untuk melanjutkan belanja di Food Heroes.' : 'Daftar sebagai pembeli dan mulai jelajahi makanan.'}</p><form onSubmit={submit} noValidate>{mode === 'register' && <label>Nama lengkap<div className="auth-input"><UserRound size={18}/><input autoComplete="name" value={name} onChange={e => setName(e.target.value)} placeholder="Nama lengkapmu" required/></div></label>}<label>Alamat email<div className="auth-input"><Mail size={18}/><input type="email" autoComplete="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="nama@email.com" required/></div></label><label>Kata sandi<div className="auth-input"><LockKeyhole size={18}/><input type={visible ? 'text' : 'password'} autoComplete={mode === 'login' ? 'current-password' : 'new-password'} value={password} onChange={e => setPassword(e.target.value)} placeholder="Masukkan kata sandi" required/><button type="button" onClick={() => setVisible(!visible)} aria-label={visible ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}>{visible ? <EyeOff size={18}/> : <Eye size={18}/>}</button></div></label>{mode === 'register' && <label>Konfirmasi kata sandi<div className="auth-input"><LockKeyhole size={18}/><input type={visible ? 'text' : 'password'} autoComplete="new-password" value={confirm} onChange={e => setConfirm(e.target.value)} placeholder="Ulangi kata sandi" required/></div></label>}{error && <div className="auth-error" role="alert">{error}</div>}<button className="auth-submit" type="submit">{mode === 'login' ? 'Masuk' : 'Daftar sebagai pembeli'} <ArrowRight size={18}/></button></form><div className="auth-switch">{mode === 'login' ? 'Belum punya akun?' : 'Sudah punya akun?'} <button onClick={() => switchMode(mode === 'login' ? 'register' : 'login')}>{mode === 'login' ? 'Daftar sekarang' : 'Masuk di sini'}</button></div><div className="auth-demo-note">Prototipe tampilan: formulir belum terhubung ke database. Peran admin pada pemilih DEMO hanya untuk melihat desain.</div></div></div>
  </main>
}

