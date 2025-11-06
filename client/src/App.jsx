import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Auth from './components/Auth'
import CreatePost from './components/CreatePost'
import Feed from './components/Feed'

export default function App() {
  const [user, setUser] = useState(()=>{ try { return JSON.parse(localStorage.getItem('user')) } catch { return null } })
  const [token, setToken] = useState(()=>localStorage.getItem('token') || '')

  useEffect(()=>{
    if (user) localStorage.setItem('user', JSON.stringify(user)); else localStorage.removeItem('user')
    if (token) localStorage.setItem('token', token); else localStorage.removeItem('token')
  }, [user, token])

  const handleLogin = (userObj, jwt) => { setUser(userObj); setToken(jwt) }
  const handleLogout = () => { setUser(null); setToken('') }

  return (
    <div className="app">
      <header><h1>Social App</h1><div className="auth">{user ? <><span>{user.username}</span><button onClick={handleLogout}>Logout</button></> : <Auth onLogin={handleLogin} />}</div></header>
      <main>{user && <CreatePost token={token} />}<Feed token={token} /></main>
    </div>
  )
}
