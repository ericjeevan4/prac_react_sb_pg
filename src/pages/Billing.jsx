import { useState } from "react";
import "./Common.css";
import { Link } from "react-router-dom";

function Billing() {
  const [bills, setBills] = useState([]);
  const [patientName, setPatientName] = useState("");
  const [consultationFee, setConsultationFee] = useState("");
  const [medicineCost, setMedicineCost] = useState("");
  const [labCharges, setLabCharges] = useState("");
  const [search, setSearch] = useState("");

  const [editId, setEditId] = useState(null);
  const [isEditing, setIsEditing] = useState(false);

  const totalAmount =
    (Number(consultationFee) || 0) +
    (Number(medicineCost) || 0) +
    (Number(labCharges) || 0);

  const addBill = () => {
    if (
      !patientName ||
      consultationFee === "" ||
      medicineCost === "" ||
      labCharges === ""
    ) {
      alert("Please fill all fields");
      return;
    }

    if (isEditing) {
      setBills(
        bills.map((bill) =>
          bill.id === editId
            ? {
                ...bill,
                patientName,
                consultationFee,
                medicineCost,
                labCharges,
                totalAmount,
              }
            : bill
        )
      );

      setIsEditing(false);
      setEditId(null);
    } else {
      const newBill = {
        id: bills.length + 1,
        patientName,
        consultationFee,
        medicineCost,
        labCharges,
        totalAmount,
      };

      setBills([...bills, newBill]);
    }

    setPatientName("");
    setConsultationFee("");
    setMedicineCost("");
    setLabCharges("");
  };

  const editBill = (bill) => {
    setPatientName(bill.patientName);
    setConsultationFee(bill.consultationFee);
    setMedicineCost(bill.medicineCost);
    setLabCharges(bill.labCharges);

    setEditId(bill.id);
    setIsEditing(true);
  };

  const deleteBill = (id) => {
    setBills(bills.filter((bill) => bill.id !== id));
  };

  return (
  <div className="patient-container">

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

    <h2>Billing Page</h2>

    {/* Input Form */}
    <div className="form">
      <input
        type="text"
        placeholder="Patient Name"
        value={patientName}
        onChange={(e) => setPatientName(e.target.value)}
      />

      <input
        type="number"
        min="0"
        placeholder="Consultation Fee"
        value={consultationFee}
        onChange={(e) => setConsultationFee(e.target.value)}
      />

      <input
        type="number"
        min="0"
        placeholder="Medicine Cost"
        value={medicineCost}
        onChange={(e) => setMedicineCost(e.target.value)}
      />

      <input
        type="number"
        min="0"
        placeholder="Lab Charges"
        value={labCharges}
        onChange={(e) => setLabCharges(e.target.value)}
      />
    </div>

    {/* Center Total and Add Bill */}
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        gap: "15px",
        marginTop: "20px",
        marginBottom: "20px",
      }}
    >
      <input
        type="text"
        value={`Total: ₹${totalAmount}`}
        readOnly
        style={{
          width: "220px",
          textAlign: "center",
        }}
      />

      <button onClick={addBill}>
        {isEditing ? "Update Bill" : "Add Bill"}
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
          <th>Consultation</th>
          <th>Medicine</th>
          <th>Lab</th>
          <th>Total</th>
          <th>Actions</th>
        </tr>
      </thead>

      <tbody>
        {bills
          .filter((bill) =>
            bill.patientName
              .toLowerCase()
              .includes(search.toLowerCase())
          )
          .map((bill) => (
            <tr key={bill.id}>
              <td>{bill.id}</td>
              <td>{bill.patientName}</td>
              <td>₹{bill.consultationFee}</td>
              <td>₹{bill.medicineCost}</td>
              <td>₹{bill.labCharges}</td>
              <td>₹{bill.totalAmount}</td>

              <td>
                <button onClick={() => editBill(bill)}>
                  Edit
                </button>

                <button
                  onClick={() => deleteBill(bill.id)}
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

export default Billing;