import React, { useState } from 'react'
import { BrowserRouter as Router,Routes,Route,Link } from 'react-router-dom'
import Blog from './Blog'
import Createblog from './Createblog'

function Blogpost() {
  const[blog,setBlog]=useState([])
  return (
    

      <Router>
          <div>

            <Routes>
                 <Route path='/' element={<Createblog blog={blog} setBlog={setBlog}/>} />
               <Route path='/blog' element={<Blog blog={blog} setBlog={setBlog}/>} />
            </Routes>

          </div>
      </Router>

    
  )
}

export default Blogpost