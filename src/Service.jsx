import React, { useState, useEffect } from "react";
import Button from "react-bootstrap/Button";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

export default function Service() {
  // table states
  const [item, setData] = useState([]);
  const [lo, setloc] = useState([]);
  const [id, setInde] = useState([]);
  const [fr, setFore] = useState([]);
  const [Dt, setDeat] = useState([]);

  // summary cards
  const [ttl, setTtl] = useState(0);
  const [Ind, setInd] = useState(0);
  const [rf, setTfr] = useState(0);
  const [dt, setTDet] = useState(0);

  const [loading, setLoading] = useState(false);

  const cards = [
    { title: "Confirmed", value: ttl, subtitle: "from last month", bg: "#5b21b6", icon: "bi bi-download" },
    { title: "Recovered", value: Ind, subtitle: "from last month", bg: "#f59e0b", icon: "bi bi-cart" },
    { title: "Deaths", value: rf, subtitle: "from last month", bg: "#9333ea", icon: "bi bi-people" },
    { title: "Active", value: dt, subtitle: "from last month", bg: "#14b8a6", icon: "bi bi-display" },
  ];

  const api = () => {
    setLoading(true);

    axios
      .get("https://api.rootnet.in/covid19-in/stats/history")
      .then((res) => {
        const last = res.data.data.length - 1;
        const regional = res.data.data[last].regional;
        const summary = res.data.data[last].summary;

        // table data
        setData(regional.map((r) => r.loc));
        setloc(regional.map((r) => r.confirmedCasesIndian));
        setInde(regional.map((r) => r.confirmedCasesForeign));
        setFore(regional.map((r) => r.discharged));
        setDeat(regional.map((r) => r.deaths));

        // summary cards
        setTtl(summary.total);
        setInd(summary.discharged);
        setTfr(summary.deaths);
        setTDet(summary.confirmedCasesForeign);

        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  };

  useEffect(() => {
    api();
  }, []);

  // build table rows dynamically
  const services = item.map((locName, i) => ({
    id: i + 1,
    name: locName,
    indian: lo[i],
    foreign: id[i],
    discharged: fr[i],
    deaths: Dt[i],
  }));

  return (
    <>
      {/* Top Navbar */}
      <nav className="navbar navbar-dark bg-dark px-4">
        <span className="navbar-brand fw-bold">MATERIAL ADMIN PRO</span>
        <div className="d-flex align-items-center gap-3">
          <span className="text-white">Overview</span>
          <span className="text-white">Documentation</span>
          <i className="bi bi-envelope text-white"></i>
          <i className="bi bi-bell text-white"></i>
        </div>
      </nav>

      <div className="d-flex bg-light min-vh-100">
        {/* Sidebar */}
        

        {/* Main Content */}
        <div className="flex-grow-1">
          <div className="container-fluid px-4 mt-4">
            {/* Header */}
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h4>COVID India Dashboard</h4>
              <Button variant="success" onClick={api}>
                Refresh API
              </Button>
            </div>

            {loading && <div className="alert alert-info">Loading COVID API...</div>}

            {/* Cards */}
            <div className="row g-4">
              {cards.map((card, i) => (
                <div className="col-xl-3 col-md-6" key={i}>
                  <div
                    className="card border-0 shadow-sm text-white h-100"
                    style={{ background: card.bg }}
                  >
                    <div className="card-body">
                      <div className="d-flex justify-content-between align-items-center">
                        <div>
                          <h4 className="fw-bold mb-0">{card.value}</h4>
                          <small className="opacity-75">{card.title}</small>
                        </div>
                        <div className="bg-white bg-opacity-25 rounded-circle p-3">
                          <i className={`${card.icon} fs-4`}></i>
                        </div>
                      </div>
                      <small className="d-block mt-3 opacity-75">{card.subtitle}</small>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Table */}
            <div className="row mt-4">
              <div className="col-12">
                <table className="table table-hover table-striped align-middle text-center">
                  <thead className="table-dark">
                    <tr>
                      <th>#</th>
                      <th>Loc</th>
                      <th>Indian</th>
                      <th>Foreign</th>
                      <th>Discharged</th>
                      <th>Deaths</th>
                    </tr>
                  </thead>

                  <tbody>
                    {services.map((s) => (
                      <tr key={s.id}>
                        <td>{s.id}</td>
                        <td className="fw-semibold">{s.name}</td>
                        <td>{s.indian}</td>
                        <td>{s.foreign}</td>
                        <td>{s.discharged}</td>
                        <td>{s.deaths}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
