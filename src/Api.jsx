import React, { useState, useEffect } from "react";
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Modal from 'react-bootstrap/Modal';

import axios from "axios";
export default function Api() {
  const [item, setData] = useState([]);

 // butene
  const [nm, setName] = useState("");
  const [ct, setCity] = useState("");
  const [mob, setMob] = useState([]);
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  let hndlnm=(e)=>{setName(e.target.value)}
  let hndlct=(e)=>{setCity(e.target.value)}
  let hndlmb=(e)=>{setMob(e.target.value)}

  let addstude=()=>{
    alert(nm+ct+mob)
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

        <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Add new Student</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form.Control type="text" onChange={hndlnm} placeholder="Enter a name:" />
      <br />

         <Form.Control type="text"onChange={hndlct}   placeholder="Enter a City:" />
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

      <table className="table table-hover table-striped align-middle text-center">
        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>City</th>
            <th>Mobile</th>
          </tr>
        </thead>

        <tbody>
          {item.map((s, i) => (
            <tr key={i}>
              <td>{s.id}</td>
              <td className="fw-semibold">{s.name}</td>
              <td>{s.city}</td>
              <td>{s.mob}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}