import React, { useState } from 'react'
import axios from 'axios'
export default function CreatePost({ token }) {
  const [content, setContent] = useState('')
  const submit = async e=>{ e.preventDefault(); if(!content.trim()) return; await axios.post('/api/posts',{content},{headers:{Authorization:'Bearer '+token}}); setContent(''); window.location.reload() }
  return (<form onSubmit={submit} className="createPost"><textarea value={content} onChange={e=>setContent(e.target.value)} placeholder="What's on your mind?"/><button>Create</button></form>)
}
