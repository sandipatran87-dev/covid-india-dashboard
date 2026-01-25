import axios from "axios";
import Button from "react-bootstrap/Button";
import "bootstrap/dist/css/bootstrap.min.css";

export default function Api() {

  const api = () => {
    console.log("Button clicked");

    axios
      .get("https://api.rootnet.in/covid19-in/stats/history")
      .then((res) => {
        console.log("API Data:", res.data);
      })
      .catch((err) => {
        console.log("API Error:", err);
      });
  };

  return (
    <>
      <h1>API Call</h1>
      <Button variant="success" onClick={api}>
        Success
      </Button>
    </>
  );
}
