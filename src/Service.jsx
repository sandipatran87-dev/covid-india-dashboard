import React, { useState, useEffect } from "react";
import Button from "react-bootstrap/Button";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

export default function Service() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(false);

  // Load API on page load
  useEffect(() => {
    api();
  }, []);

  const api = () => {
    setLoading(true);

    axios
      .get("https://api.rootnet.in/covid19-in/stats/history")
      .then((res) => {
        const latest = res.data.data.at(-1).summary;

        setStats({
          confirmed: latest.total,
          recovered: latest.discharged,
          deaths: latest.deaths,
          active: latest.total - latest.discharged - latest.deaths,
        });

        setLoading(false);
      })
      .catch((err) => {
        console.log("API Error:", err);
        setLoading(false);
      });
  };

  const cards = [
    { title: "Confirmed", value: stats?.confirmed || "—", subtitle: "India Total", bg: "#5b21b6", icon: "bi bi-activity" },
    { title: "Recovered", value: stats?.recovered || "—", subtitle: "Till date", bg: "#14b8a6", icon: "bi bi-heart-pulse" },
    { title: "Deaths", value: stats?.deaths || "—", subtitle: "Till date", bg: "#9333ea", icon: "bi bi-x-circle" },
    { title: "Active", value: stats?.active || "—", subtitle: "Current", bg: "#f59e0b", icon: "bi bi-exclamation-triangle" },
  ];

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
        <div className="bg-white border-end" style={{ width: "250px" }}>
          <div className="p-3 fw-bold fs-5">Workspace</div>
          <ul className="list-unstyled px-3 text-muted">
            <li className="py-2 fw-semibold text-primary">Overview</li>
            <li className="py-2">Dashboards</li>
            <li className="py-2">Default</li>
            <li className="py-2">Minimal</li>
            <li className="py-2">Analytics</li>
            <li className="py-2">Accounting</li>
            <li className="py-2">Orders</li>
            <li className="py-2">Projects</li>
            <li className="py-2">Layouts</li>
            <li className="py-2">Pages</li>
          </ul>
        </div>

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

            {loading && (
              <div className="alert alert-info">Loading COVID API...</div>
            )}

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
                      <small className="d-block mt-3 opacity-75">
                        {card.subtitle}
                      </small>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Revenue + Segments (Static like image) */}
            <div className="row mt-4">

              {/* Revenue */}
              <div className="col-lg-8">
                <div className="card shadow-sm">
                  <div
                    className="card-header text-white fw-bold d-flex justify-content-between align-items-center"
                    style={{ background: "#5b21b6" }}
                  >
                    <div>
                      Revenue Breakdown
                      <div className="small fw-normal">
                        Compared to previous year
                      </div>
                    </div>
                    <div>
                      <i className="bi bi-download me-3"></i>
                      <i className="bi bi-printer"></i>
                    </div>
                  </div>

                  <div className="card-body">
                    <div className="row">
                      <div className="col-md-4">
                        <small className="text-muted">Actual Revenue</small>
                        <h4 className="fw-bold">$59,482</h4>

                        <small className="text-muted">Revenue Target</small>
                        <h5 className="fw-bold">$50,000</h5>

                        <small className="text-muted">Goal</small>
                        <h5 className="fw-bold text-success">119%</h5>
                      </div>

                      <div className="col-md-8">
                        {["January","February","March","April","May","June"].map(
                          (m, i) => (
                            <div key={i} className="mb-2">
                              <small>{m}</small>
                              <div className="progress" style={{ height: "14px" }}>
                                <div
                                  className="progress-bar"
                                  style={{
                                    width: `${(i + 1) * 15}%`,
                                    background: "#7c3aed",
                                  }}
                                ></div>
                              </div>
                            </div>
                          )
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="card-footer text-end text-primary fw-semibold">
                    OPEN REPORT <i className="bi bi-arrow-right"></i>
                  </div>
                </div>
              </div>

              {/* Segments */}
              <div className="col-lg-4 mt-4 mt-lg-0">
                <div className="card shadow-sm">
                  <div
                    className="card-header text-white fw-bold"
                    style={{ background: "#5b21b6" }}
                  >
                    Segments
                    <div className="small fw-normal">
                      Revenue sources
                    </div>
                  </div>

                  <div className="card-body">
                    <div className="text-center">
                      <div
                        className="rounded-circle mx-auto"
                        style={{
                          width: "180px",
                          height: "180px",
                          background:
                            "conic-gradient(#5b21b6 0% 45%, #14b8a6 45% 70%, #9333ea 70% 88%, #f59e0b 88% 100%)",
                        }}
                      ></div>
                    </div>

                    <ul className="list-unstyled mt-3">
                      <li><span className="badge me-2" style={{ background: "#5b21b6" }}></span> Alpha</li>
                      <li><span className="badge me-2" style={{ background: "#14b8a6" }}></span> Beta</li>
                      <li><span className="badge me-2" style={{ background: "#9333ea" }}></span> Gamma</li>
                      <li><span className="badge me-2" style={{ background: "#f59e0b" }}></span> Delta</li>
                    </ul>
                  </div>

                  <div className="card-footer text-end text-primary fw-semibold">
                    OPEN REPORT <i className="bi bi-arrow-right"></i>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </div>
      </div>
    </>
  );
}
