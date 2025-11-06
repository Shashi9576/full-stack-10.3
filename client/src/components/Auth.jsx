import React, { useState } from 'react'
import axios from 'axios'
export default function Auth({ onLogin }) {
  const [isReg, setIsReg] = useState(false)
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [err, setErr] = useState('')

  const submit = async (e)=>{
    e.preventDefault()
    try{
      if (isReg) { await axios.post('/api/auth/register',{username,password,name}); setIsReg(false); setErr('Registered — please login') }
      else { const r = await axios.post('/api/auth/login',{username,password}); onLogin(r.data.user, r.data.token) }
    }catch(er){ setErr(er.response?.data?.message || 'Auth error') }
  }

  return (<form onSubmit={submit} className="authForm">
    {isReg && <input placeholder="Name" value={name} onChange={e=>setName(e.target.value)}/>}
    <input placeholder="Username" value={username} onChange={e=>setUsername(e.target.value)}/>
    <input type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)}/>
    {err && <div className="error">{err}</div>}
    <div className="actions">
      <button type="submit">{isReg ? 'Register' : 'Login'}</button>
      <button type="button" onClick={()=>setIsReg(s=>!s)}>{isReg ? 'Switch to Login' : 'Switch to Register'}</button>
    </div>
  </form>)
}
