import BASE_URL from "../config/api";

import { checkTokenValidity, authHeaders } from "../services/auth";
import { useParams } from "react-router";
import { useState } from "react";
import { Link, useNavigate } from "react-router";
import buttons from "../styles/buttons.module.css";
import forms from "../styles/forms.module.css";

import back from "../assets/icons/arrow.png";

function AddFuelEntry() {
  const navigate = useNavigate();
  const { vehicleId } = useParams();
  const [form, setForm] = useState({ date: "", mileage: "", liters: "", price: "" });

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
      const response = await fetch(`${BASE_URL}/vehicles/${vehicleId}/fuel-entries`, {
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
      <h2>Add Fuel Entry</h2>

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
          <label htmlFor="liters">Liters</label>
          <input id="liters" name="liters" type="number" autoComplete="off" step="any" min={0} value={form.liters} onChange={handleChange} required />
        </div>

        <div className={forms.field}>
          <label htmlFor="price">Price</label>
          <input id="price" name="price" type="number" autoComplete="off" step="any" min={0} value={form.price} onChange={handleChange} required />
        </div>

        {error && <p className={forms.error}>{error}</p>}

        <button type="submit" className={buttons.primary} disabled={loading}>
          {loading ? "Adding..." : "Add entry"}
        </button>
      </form>
    </>
  )
}

export default AddFuelEntry;