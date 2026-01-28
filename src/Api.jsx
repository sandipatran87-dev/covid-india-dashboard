import React, { useState, useEffect } from "react";
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Modal from 'react-bootstrap/Modal';

import axios from "axios";
export default function Api() {
  const [item, setData] = useState([]);
  // update
   const [id, setid] = useState("");
   const [unm, setuName] = useState("");
  const [uct, setuCity] = useState("");
  const [umob, setuMob] = useState([]);

 // save
  const [nm, setName] = useState("");
  const [ct, setCity] = useState("");
  const [mob, setMob] = useState([]);
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  let hndlnm=(e)=>{setName(e.target.value)}
  let hndlct=(e)=>{setCity(e.target.value)}
  let hndlmb=(e)=>{setMob(e.target.value)}

  // Update 


   let uhndlnm=(e)=>{setuName(e.target.value)}
  let uhndlct=(e)=>{setuCity(e.target.value)}
  let uhndlmb=(e)=>{setuMob(e.target.value)}



    const [ushow, setuShow] = useState(false);
  const uandleClose = () => setuShow(false);
  const uandleShow = () => setuShow(true);

  let addstude=()=>{
   
    const dt={
      name:nm,
      city:ct,
      mob:mob
    }
     axios.post("http://localhost:8080/stud/save",dt)
     .then(res=>{
      alert("Success")
      api()

       setShow(false);

     })

  }



   let getdata=(id,nm,ct,mob)=>{
    setid(id)
    setuName(nm)
    setuCity(ct)
    setuMob(mob)
    uandleShow()
   }

  //udtstude

  
  let updtsude=()=>{
   
    const dt={
      name:unm,
      city:uct,
      mob:umob,
      id:id
    }
     axios.put("http://localhost:8080/stud/updt",dt)
     .then(res=>{
      alert("Update Success")
      api()

       setuShow(false);

     })

  }

   let del=(id)=>{
      alert(id)

      axios.delete("http://localhost:8080/stud/delete/"+id)
      .then(res=>{
        alert("Delete Successfully....!")
         api()
         setShow(false);

      })

     }

  const api = () => {
    axios
      .get("http://localhost:8080/stud/Stud")
      .then((res) => {
        setData(res.data);
      })
     
  };

  useEffect(() => {
    api();
  }, []);


  return (
    <>
     
     <Button variant="primary" onClick={handleShow}>
        Add Student
      </Button>



         {/*save*/}

        <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Add new Student</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form.Control type="text" onChange={hndlnm} placeholder="Enter a name:" />
      <br />

         <Form.Control type="text" onChange={hndlct}   placeholder="Enter a City:" />
      <br />

        <Form.Control type="number" onChange={hndlmb} placeholder="Enter a Mobile:" />
      <br />

        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="primary" onClick={addstude}>
            Save Changes
          </Button>
        </Modal.Footer>
      </Modal>

      {/*update */}
      
      
      
        <Modal show={ushow} onHide={uandleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Update Student</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form.Control type="text" value={unm} onChange={uhndlnm} placeholder="Enter a name:" />
      <br />

         <Form.Control type="text"value={uct} onChange={uhndlct}   placeholder="Enter a City:" />
      <br />

        <Form.Control type="number"value={umob} onChange={uhndlmb} placeholder="Enter a Mobile:" />
      <br />

        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={uandleClose}>
            Close
          </Button>
          <Button variant="primary"onClick={updtsude} >
            Update Changes
          </Button>
        </Modal.Footer>
      </Modal>

      <table className="table table-hover table-striped align-middle text-center">
        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>City</th>
            <th>Mobile</th>
             <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {item.map((s, i) => (
            <tr key={i}>
              <td>{s.id}</td>
              <td className="fw-semibold">{s.name}</td>
              <td>{s.city}</td>
              <td>{s.mob}</td>
              <td> <Button variant="danger"onClick={() => del(s.id)}>Delete</Button>
               <Button variant="warning"onClick={() => getdata(s.id,s.name,s.city,s.mob)}>Warning</Button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}