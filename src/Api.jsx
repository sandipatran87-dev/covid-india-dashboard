

import axios from 'axios';

import Button from 'react-bootstrap/Button';
export default function Api(){

  let api=()=>{
 axios.get("https://api.covid19india.org/data.json")
 .then(res=>{
    console.log(res.data)
 })

  }


    return(
  <>
       <h1>API Call</h1>
        <Button variant="success"onClick={api}>Success</Button>
  </>
    )
}