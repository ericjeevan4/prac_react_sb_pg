import { useState } from "react";
import "./Common.css"; // Reusing the same CSS
import { Link } from "react-router-dom";


function Doctors() {
  const [doctors, setDoctors] = useState([]);
  const [name, setName] = useState("");
  const [specialization, setSpecialization] = useState("");
  const [experience, setExperience] = useState("");
  const [contact, setContact] = useState("");
  const [search, setSearch] = useState("");

  const [editId, setEditId] = useState(null);
  const [isEditing, setIsEditing] = useState(false);

  const addDoctor = () => {
    if (!name || !specialization || !experience || !contact) {
      alert("Please fill all fields");
      return;
    }

    if (isEditing) {
      setDoctors(
        doctors.map((doctor) =>
          doctor.id === editId
            ? {
                ...doctor,
                name,
                specialization,
                experience,
                contact,
              }
            : doctor
        )
      );

      setIsEditing(false);
      setEditId(null);
    } else {
      const newDoctor = {
        id: doctors.length + 1,
        name,
        specialization,
        experience,
        contact,
      };

      setDoctors([...doctors, newDoctor]);
    }

    setName("");
    setSpecialization("");
    setExperience("");
    setContact("");
  };

  const editDoctor = (doctor) => {
    setName(doctor.name);
    setSpecialization(doctor.specialization);
    setExperience(doctor.experience);
    setContact(doctor.contact);

    setEditId(doctor.id);
    setIsEditing(true);
  };

  const deleteDoctor = (id) => {
    setDoctors(doctors.filter((doctor) => doctor.id !== id));
  };

  return (
    <div className="patient-container">
      <h2>Doctors Page</h2>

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

      {/* Form */}
      <div className="form">
        <input
          type="text"
          placeholder="Doctor Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="text"
          placeholder="Specialization"
          value={specialization}
          onChange={(e) => setSpecialization(e.target.value)}
        />

        <input
          type="number"
          placeholder="Experience (Years)"
          value={experience}
          onChange={(e) => setExperience(e.target.value)}
        />

        <input
          type="text"
          placeholder="Contact Number"
          value={contact}
          onChange={(e) => setContact(e.target.value)}
        />

        <button onClick={addDoctor}>
          {isEditing ? "Update Doctor" : "Add Doctor"}
        </button>
      </div>

      {/* Search */}
      <div style={{ margin: "20px 0", textAlign: "right" }}>
        <input
          type="text"
          placeholder="Search by doctor name"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Table */}
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Specialization</th>
            <th>Experience</th>
            <th>Contact</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {doctors
            .filter((doctor) =>
              doctor.name.toLowerCase().includes(search.toLowerCase())
            )
            .map((doctor) => (
              <tr key={doctor.id}>
                <td>{doctor.id}</td>
                <td>{doctor.name}</td>
                <td>{doctor.specialization}</td>
                <td>{doctor.experience} Years</td>
                <td>{doctor.contact}</td>

                <td>
                  <button onClick={() => editDoctor(doctor)}>
                    Edit
                  </button>

                  <button
                    onClick={() => deleteDoctor(doctor.id)}
                    style={{
                      marginLeft: "10px",
                      backgroundColor: "red",
                    }}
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

export default Doctors;