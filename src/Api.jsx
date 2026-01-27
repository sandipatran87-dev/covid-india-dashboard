import React, { useState, useEffect } from "react";
import axios from "axios";
import Button from "react-bootstrap/Button";

export default function Api() {
  const [item, setData] = useState([]);

  const api = () => {
    axios
      .get("http://localhost:8080/passbook/detail")
      .then((res) => {
        setData(res.data);
      })
     
  };

  useEffect(() => {
    api();
  }, []);

  return (
    <>
      <Button variant="success" onClick={api} className="mb-3">
        Refresh
      </Button>

      <table className="table table-hover table-striped align-middle text-center">
        <thead className="table-dark">
          <tr>
            <th>Name</th>
            <th>Acno</th>
            <th>RD Amount</th>
            <th>RD Date</th>
          </tr>
        </thead>

        <tbody>
          {item.map((s, i) => (
            <tr key={i}>
              <td>{s.name}</td>
              <td className="fw-semibold">{s.acno}</td>
              <td>{s.rdamt}</td>
              <td>{s.rddate}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}