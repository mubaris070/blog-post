import React from 'react'
import './Blog.css'

function Blog({blog,setBlog}) {


 function dlt(index){
  const newtsk = [...blog]
  newtsk.splice(index,1)
  setBlog(newtsk)
 }

  return (
    <div className='blog'>
        <h2 style={{fontStyle:"italic", textDecoration:"underline"}}>All Blogs</h2>
        
        {blog.map((st,index)=>
        <div key={index}>
            <h4 className='title'>{st.title}</h4>
            <p className='body'>{st.body}</p>
            <button className='btn' onClick={()=>{dlt(index)}}>Delete</button>
        </div>)}
    </div>
  )
}

export default Blog