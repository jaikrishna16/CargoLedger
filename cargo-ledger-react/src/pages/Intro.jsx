import "./Intro.css";
import truckImg from "../assets/truck-2.jpg";
import { useNavigate } from "react-router-dom";


function Intro() {
    const navigate = useNavigate();

    const handleLogin = () => {
        navigate("/login");
    };
   return (
    <div className="container">

      <div className="left">

        <h1 className="heading">
          Truck Management System
        </h1>

        <p>
          Manage trucks, cargo, drivers and delivery tracking
          efficiently with modern logistics solutions.
        </p>

        <div>
          <button className="bu" onClick={handleLogin}>Get Started</button>
        </div>

      </div>

      <div className="right">
        <img src={truckImg} alt="Truck" />
      </div>

    </div>
  );
}

export default Intro;