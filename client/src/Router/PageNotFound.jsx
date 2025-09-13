import React from 'react'
import { useNavigate } from 'react-router-dom'

export const PageNotFound = () => {
    const navigate = useNavigate();
    let obj1 ={ color:'brown', backgroundColor:'#fff', fontSize: '15px', borderRadius: '5px', padding:'2px'}

  return (
    <div style={{color:'blue', backgroundColor:'red',padding:'20px'}}>
      <h1>page not found</h1>
      <button style={{...obj1}} onClick={()=>navigate(-1)}>Back</button>
    </div>
  )
}

// export default PageNotFound
