import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Blogpost from './Blogpost'
import './Blog.css'


function Createblog({blog,setBlog}) {
    const[title,setTitle]=useState("")
        const[body,setBody]=useState("")
        const navigate=useNavigate();

        function submit(e){
           e.preventDefault()
           const newts = [...blog,{title,body}]
           setBlog(newts)
           navigate("/blog")
        }
    
  return (
    <div>
        <h3 className='crtblg'>CREATE BLOG</h3>
        <form onSubmit={submit} className='form'>
            <div><input type="text"  className='input' placeholder='Enter a title' onChange={(e)=>{setTitle(e.target.value)}}  /></div>
            <div><textarea className='text' placeholder='Enter a blog' onChange={(e)=>{setBody(e.target.value)}}/></div>
            <button type="submit" className='btn'>ADD</button>
        </form>

    </div>
  )
}

export default Createblog