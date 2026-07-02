import "./App.css";
import { Link } from "react-router-dom";

function App() {
  return (
    <div className="container">
      <h1>Hospital Management System</h1>
      

      <div className="cards">
        <Link to="/patients" className="card">
          Patients
        </Link>

        <Link to="/doctors" className="card">
          Doctors
        </Link>

        <Link to="/appointments" className="card">
          Appointments
        </Link>

        <Link to="/prescriptions" className="card">
          Prescriptions
        </Link>

        <Link to="/billing" className="card">
          Billing
        </Link>
      </div>
    </div>
  );
}

export default App;