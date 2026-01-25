
import Button from 'react-bootstrap/Button';
import { useState } from 'react';
export default function Home() {

     const[nm,SetNm]=useState("")
     let getnm=(e)=>{
       SetNm(e.target.value)
     }

    function test(){
        alert("You Clicked Me "+ nm)
    }
  
  return (
    <>
      <h1>This is Home</h1>
         Name <input type='text' onChange={getnm}></input>
         <Button variant="success"onClick={test}>Success</Button>
         <h1>{nm}</h1>
    </>
  )
}
 