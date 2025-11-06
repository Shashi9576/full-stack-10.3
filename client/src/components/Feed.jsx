import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Post from './Post'
export default function Feed({ token }) {
  const [posts, setPosts] = useState([])
  useEffect(()=>{ axios.get('/api/posts').then(r=>setPosts(r.data)).catch(()=>{}) }, [])
  return (<div className="feed">{posts.map(p=> <Post key={p._id} post={p} token={token}/>)}</div>)
}
