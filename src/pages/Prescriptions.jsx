import { useState } from "react";
import "./Common.css";
import { Link } from "react-router-dom";

function Prescriptions() {
  const [prescriptions, setPrescriptions] = useState([]);
  const [patientName, setPatientName] = useState("");
  const [doctorName, setDoctorName] = useState("");
  const [medicine, setMedicine] = useState("");
  const [dosage, setDosage] = useState("");
  const [instructions, setInstructions] = useState("");
  const [search, setSearch] = useState("");

  const [editId, setEditId] = useState(null);
  const [isEditing, setIsEditing] = useState(false);

  const addPrescription = () => {
    if (
      !patientName ||
      !doctorName ||
      !medicine ||
      !dosage ||
      !instructions
    ) {
      alert("Please fill all fields");
      return;
    }

    if (isEditing) {
      setPrescriptions(
        prescriptions.map((prescription) =>
          prescription.id === editId
            ? {
                ...prescription,
                patientName,
                doctorName,
                medicine,
                dosage,
                instructions,
              }
            : prescription
        )
      );

      setIsEditing(false);
      setEditId(null);
    } else {
      const newPrescription = {
        id: prescriptions.length + 1,
        patientName,
        doctorName,
        medicine,
        dosage,
        instructions,
      };

      setPrescriptions([
        ...prescriptions,
        newPrescription,
      ]);
    }

    setPatientName("");
    setDoctorName("");
    setMedicine("");
    setDosage("");
    setInstructions("");
  };

  const editPrescription = (prescription) => {
    setPatientName(prescription.patientName);
    setDoctorName(prescription.doctorName);
    setMedicine(prescription.medicine);
    setDosage(prescription.dosage);
    setInstructions(prescription.instructions);

    setEditId(prescription.id);
    setIsEditing(true);
  };

  const deletePrescription = (id) => {
    setPrescriptions(
      prescriptions.filter(
        (prescription) => prescription.id !== id
      )
    );
  };

  return (
    <div className="patient-container">
      <h2>Prescriptions Page</h2>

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
          placeholder="Patient Name"
          value={patientName}
          onChange={(e) =>
            setPatientName(e.target.value)
          }
        />

        <input
          type="text"
          placeholder="Doctor Name"
          value={doctorName}
          onChange={(e) =>
            setDoctorName(e.target.value)
          }
        />

        <input
          type="text"
          placeholder="Medicine"
          value={medicine}
          onChange={(e) =>
            setMedicine(e.target.value)
          }
        />

        <input
          type="text"
          placeholder="Dosage"
          value={dosage}
          onChange={(e) =>
            setDosage(e.target.value)
          }
        />

        <textarea
          placeholder="Instructions"
          value={instructions}
          onChange={(e) =>
            setInstructions(e.target.value)
          }
          rows="3"
          style={{
            width: "380px",
            padding: "10px",
          }}
        />

        <button onClick={addPrescription}>
          {isEditing
            ? "Update Prescription"
            : "Add Prescription"}
        </button>
      </div>

      {/* Search */}
      <div style={{ margin: "20px 0", textAlign: "right" }}>
        <input
          type="text"
          placeholder="Search by patient name"
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />
      </div>

      {/* Table */}
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Patient</th>
            <th>Doctor</th>
            <th>Medicine</th>
            <th>Dosage</th>
            <th>Instructions</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {prescriptions
            .filter((prescription) =>
              prescription.patientName
                .toLowerCase()
                .includes(search.toLowerCase())
            )
            .map((prescription) => (
              <tr key={prescription.id}>
                <td>{prescription.id}</td>
                <td>{prescription.patientName}</td>
                <td>{prescription.doctorName}</td>
                <td>{prescription.medicine}</td>
                <td>{prescription.dosage}</td>
                <td>{prescription.instructions}</td>

                <td>
                  <button
                    onClick={() =>
                      editPrescription(
                        prescription
                      )
                    }
                  >
                    Edit
                  </button>

                  <button
                    onClick={() =>
                      deletePrescription(
                        prescription.id
                      )
                    }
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

export default Prescriptions;