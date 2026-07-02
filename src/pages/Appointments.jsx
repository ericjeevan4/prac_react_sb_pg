import { useState } from "react";
import "./Common.css";
import { Link } from "react-router-dom";


function Appointments() {
  const [appointments, setAppointments] = useState([]);
  const [patientName, setPatientName] = useState("");
  const [doctorName, setDoctorName] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [status, setStatus] = useState("");
  const [search, setSearch] = useState("");

  const [editId, setEditId] = useState(null);
  const [isEditing, setIsEditing] = useState(false);

  const addAppointment = () => {
    if (
      !patientName ||
      !doctorName ||
      !date ||
      !time ||
      !status
    ) {
      alert("Please fill all fields");
      return;
    }

    if (isEditing) {
      setAppointments(
        appointments.map((appointment) =>
          appointment.id === editId
            ? {
                ...appointment,
                patientName,
                doctorName,
                date,
                time,
                status,
              }
            : appointment
        )
      );

      setIsEditing(false);
      setEditId(null);
    } else {
      const newAppointment = {
        id: appointments.length + 1,
        patientName,
        doctorName,
        date,
        time,
        status,
      };

      setAppointments([...appointments, newAppointment]);
    }

    setPatientName("");
    setDoctorName("");
    setDate("");
    setTime("");
    setStatus("");
  };

  const editAppointment = (appointment) => {
    setPatientName(appointment.patientName);
    setDoctorName(appointment.doctorName);
    setDate(appointment.date);
    setTime(appointment.time);
    setStatus(appointment.status);

    setEditId(appointment.id);
    setIsEditing(true);
  };

  const deleteAppointment = (id) => {
    setAppointments(
      appointments.filter(
        (appointment) => appointment.id !== id
      )
    );
  };

  return (
    <div className="patient-container">
      <h2>Appointments Page</h2>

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
          onChange={(e) => setPatientName(e.target.value)}
        />

        <input
          type="text"
          placeholder="Doctor Name"
          value={doctorName}
          onChange={(e) => setDoctorName(e.target.value)}
        />

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        <input
          type="time"
          value={time}
          onChange={(e) => setTime(e.target.value)}
        />

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="">Select Status</option>
          <option>Scheduled</option>
          <option>Completed</option>
          <option>Cancelled</option>
        </select>

        <button onClick={addAppointment}>
          {isEditing
            ? "Update Appointment"
            : "Add Appointment"}
        </button>
      </div>

      {/* Search */}
      <div style={{ margin: "20px 0", textAlign: "right" }}>
        <input
          type="text"
          placeholder="Search by patient name"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Table */}
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Patient</th>
            <th>Doctor</th>
            <th>Date</th>
            <th>Time</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {appointments
            .filter((appointment) =>
              appointment.patientName
                .toLowerCase()
                .includes(search.toLowerCase())
            )
            .map((appointment) => (
              <tr key={appointment.id}>
                <td>{appointment.id}</td>
                <td>{appointment.patientName}</td>
                <td>{appointment.doctorName}</td>
                <td>{appointment.date}</td>
                <td>{appointment.time}</td>
                <td>{appointment.status}</td>

                <td>
                  <button
                    onClick={() =>
                      editAppointment(appointment)
                    }
                  >
                    Edit
                  </button>

                  <button
                    onClick={() =>
                      deleteAppointment(
                        appointment.id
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

export default Appointments;