import { useState } from "react";
import "./Common.css";
import { Link } from "react-router-dom";

function Patients() {
  const [patients, setPatients] = useState([]);
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [disease, setDisease] = useState("");
  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);
  const [isEditing, setIsEditing] = useState(false);

  const addPatient = () => {
    if (!name || !age || !gender || !disease) {
        alert("Please fill all fields");
        return;
    }

    if (isEditing) {
        setPatients(
        patients.map((patient) =>
            patient.id === editId
            ? { ...patient, name, age, gender, disease }
            : patient
        )
        );

        setIsEditing(false);
        setEditId(null);
    } else {
        const newPatient = {
        id: patients.length + 1,
        name,
        age,
        gender,
        disease,
        };

        setPatients([...patients, newPatient]);
    }

    setName("");
    setAge("");
    setGender("");
    setDisease("");
  };
  const editPatient = (patient) => {
    setName(patient.name);
    setAge(patient.age);
    setGender(patient.gender);
    setDisease(patient.disease);

    setEditId(patient.id);
    setIsEditing(true);
  };

  const deletePatient = (id) => {
    setPatients(patients.filter((patient) => patient.id !== id));
  };



  return (
    <div className="patient-container">
      <h2>Patients Page</h2>

      {/* Back Button */}
      <div
        style={{
          textAlign: "left",
          marginBottom: "10px",
        }}
      >
        <Link
          to="/"
          style={{
            textDecoration: "none",
            color: "#1976d2",
            fontWeight: "600",
            fontSize: "12px",
            border: "1px solid #1976d2",
            padding: "6px 20px",
            borderRadius: "6px",
            display: "inline-block",
          }}
        >
          ← Back to Dashboard
        </Link>
      </div>

      {/* Add Patient Form */}
      <div className="form">
        <input
          type="text"
          placeholder="Patient Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="number"
          placeholder="Age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />

        <select
          value={gender}
          onChange={(e) => setGender(e.target.value)}
        >
          <option value="">Select Gender</option>
          <option>Male</option>
          <option>Female</option>
          <option>Other</option>
        </select>

        <input
          type="text"
          placeholder="Disease"
          value={disease}
          onChange={(e) => setDisease(e.target.value)}
        />

        <button onClick={addPatient}>
            {isEditing ? "Update Patient" : "Add Patient"}
        </button>
      </div>

      {/* Search Box */}
      <div style={{ margin: "20px 0", textAlign: "right" }}>
        <input
          type="text"
          placeholder="Search by patient name"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Patient Table */}
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Age</th>
            <th>Gender</th>
            <th>Disease</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {patients
            .filter((patient) =>
              patient.name.toLowerCase().includes(search.toLowerCase())
            )
            .map((patient) => (
              <tr key={patient.id}>
                <td>{patient.id}</td>
                <td>{patient.name}</td>
                <td>{patient.age}</td>
                <td>{patient.gender}</td>
                <td>{patient.disease}</td>

                <td>
                    <button onClick={() => editPatient(patient)}>
                        Edit
                    </button>

                    <button
                        onClick={() => deletePatient(patient.id)}
                        style={{ marginLeft: "10px", backgroundColor: "red" }}
                    >
                        Delete
                    </button>
                </td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
}

export default Patients;