
import Form from 'react-bootstrap/Form';

import Button from 'react-bootstrap/Button';
import { useState } from 'react';

export default function About() {
  const [n1,setN1]=useState(0)
   const [n2,setN2]=useState(0)
    const [ans,setAns]=useState(0)
  
  
   let setn1=(e)=>{setN1(e.target.value)}
   let setn2=(e)=>{setN2(e.target.value)}
   
   let add=()=>{

    let num1=(Number(n1))
    let num2=(Number(n2))
  let Ans=n1+n2
  setAns(num1+num2)

   }

  return (
    <>
           <h1>This is About</h1>
             <Form.Control type="number"onChange={setn1} placeholder="Enter 1st Number: " />
      <br />
           <Form.Control type="number"onChange={setn2}  placeholder="Enter 2sec Number: " />
      <br />
        
             <Button variant="danger"onClick={add}>Danger</Button>
             <h1>{ans}</h1>
    </>
  )
}
 