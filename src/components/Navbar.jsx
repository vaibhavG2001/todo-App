import React from 'react'

export default function Navbar() {
  let stylehere={
    listStyle:"none",
    margin:"1rem"
  }



  return (
    <div>

      

      <ul style={{display:"flex",backgroundColor:"#444",margin:"0",padding:"0"}}>
        <li style={stylehere}>Home</li>
        <li style={stylehere}>About</li>
        <li style={stylehere}>Contact us</li>
        <li style={stylehere}>Help</li>
      </ul>


      
    </div>
  )
}
