import BASE_URL from "../config/api";

import { checkTokenValidity, authHeaders } from "../services/auth";
import { useParams } from "react-router";
import { useState } from "react";
import { Link, useNavigate } from "react-router";
import buttons from "../styles/buttons.module.css";
import forms from "../styles/forms.module.css";

import back from "../assets/icons/arrow.png";

const MAINTENANCE_CATEGORIES = [
  { value: "OIL_AND_FLUIDS", label: "Oils and Fluids" },
  { value: "TIRES_AND_WHEELS", label: "Tires and Wheels" },
  { value: "BRAKES", label: "Brakes" },
  { value: "INSPECTION", label: "Inspection" },
  { value: "REPAIR", label: "Repair" },
  { value: "OTHER", label: "Other" }
]

function AddMaintenanceEntry() {
  const navigate = useNavigate();
  const { vehicleId } = useParams();
  const [form, setForm] = useState({ date: "", mileage: "", category: "", description: "", cost: "" });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm({ ...form, [name]: value });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    setLoading(true);

    try {
      const response = await fetch(`${BASE_URL}/vehicles/${vehicleId}/maintenance-entries`, {
        method: "POST",
        headers: authHeaders(),
        body: JSON.stringify(form),
      });

      if (!checkTokenValidity(response, navigation)) return;

      if (!response.ok) {
        setError(response.message);
        return;
      }

      navigate("/vehicles");
    } catch (err) {
      setErrors("Could not reach the server. Try again later.");
    } finally {
      setLoading(false);
    }
  }


  return (
    <>
      <Link to="/vehicles" className={`${buttons.round} ${buttons.backPosition}`} aria-label="Back">
        <img src={back} alt="" />
      </Link>
      <h2>Add Maintenance Entry</h2>

      <form className={forms.form} onSubmit={handleSubmit}>
        <div className={forms.field}>
          <label htmlFor="date">Date</label>
          <input id="date" name="date" type="date" autoComplete="off" value={form.date} onChange={handleChange} required />
        </div>

        <div className={forms.field}>
          <label htmlFor="mileage">Mileage</label>
          <input id="mileage" name="mileage" type="text" autoComplete="off" step="any" min={0} value={form.mileage} onChange={handleChange} required />
        </div>

        <div className={forms.field}>
          <label htmlFor="category">Category</label>
          <select id="category" name="category" value={form.category} onChange={handleChange} required>
            <option value="">Select Category</option>
            {MAINTENANCE_CATEGORIES.map((c) => (
              <option key={c.value} value={c.value}>{c.label}</option>
            ))}
          </select>
        </div>

        <div className={forms.field}>
          <label htmlFor="description">Description</label>
          <input id="description" name="description" type="text" autoComplete="off" value={form.description} onChange={handleChange} required />
        </div>

        <div className={forms.field}>
          <label htmlFor="cost">Cost</label>
          <input id="cost" name="cost" type="number" autoComplete="off" step="any" min={0} value={form.cost} onChange={handleChange} required />
        </div>

        {error && <p className={forms.error}>{error}</p>}

        <button type="submit" className={buttons.primary} disabled={loading}>
          {loading ? "Adding..." : "Add entry"}
        </button>
      </form>
    </>
  )
}

export default AddMaintenanceEntry;