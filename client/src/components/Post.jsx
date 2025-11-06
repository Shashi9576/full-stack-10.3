import React, { useState, useEffect } from 'react'
import axios from 'axios'
export default function Post({ post, token }) {
  const [likes, setLikes] = useState(post.likes?.length||0)
  const [comments, setComments] = useState([])
  const [text, setText] = useState('')
  useEffect(()=>{ axios.get('/api/comments/'+post._id).then(r=>setComments(r.data)).catch(()=>{}) },[post._id])
  const toggleLike = async ()=>{ await axios.post('/api/posts/'+post._id+'/like',{}, {headers:{Authorization:'Bearer '+token}}); const r=await axios.get('/api/posts'); const p=r.data.find(x=>x._id===post._id); setLikes(p.likes?.length||0) }
  const addComment = async e=>{ e.preventDefault(); if(!text.trim()) return; await axios.post('/api/comments/'+post._id,{text},{headers:{Authorization:'Bearer '+token}}); setText(''); const r=await axios.get('/api/comments/'+post._id); setComments(r.data) }
  return (<div className="post"><div className="meta">{post.author?.username} · {new Date(post.createdAt).toLocaleString()}</div><p>{post.content}</p><div className="actions"><button onClick={toggleLike}>Like ({likes})</button></div><div className="comments">{comments.map(c=><div key={c._id}><strong>{c.author?.username}</strong>: {c.text}</div>)}{token ? <form onSubmit={addComment}><input value={text} onChange={e=>setText(e.target.value)}/><button>Add</button></form> : <div>Login to comment</div>}</div></div>)
}
