import BASE_URL from "../config/api";

import { checkTokenValidity, authHeaders } from "../services/auth";
import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router";
import buttons from "../styles/buttons.module.css";
import forms from "../styles/forms.module.css";

import back from "../assets/icons/arrow.png";

function toNumber(value) {
  return value === "" ? null : Number(value);
}

function toText(value) {
  const trimmed = value.trim();
  return trimmed === "" ? null : trimmed;
}

function AddManual() {
  const navigate = useNavigate();
  const location = useLocation();

  const [form, setForm] = useState({ registrationNumber: location.state?.registrationNumber ?? "", type: "", make: "", model: "", modelYear: "", color: "", fuelType: "", vin: "", variant: "", chassisType: "", engineVolume: "", enginePower: "", mileage: "" });
  const [errors, setErrors] = useState([]);
  const [loading, setLoading] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm({ ...form, [name]: value });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setErrors([]);

    setLoading(true);

    try {
      const body = {
        registrationNumber: form.registrationNumber.trim(),
        type: toText(form.type),
        make: form.make.trim(),
        model: form.model.trim(),
        modelYear: toNumber(form.modelYear),
        color: toText(form.color),
        fuelType: toText(form.fuelType),
        vin: toText(form.vin),
        variant: toText(form.variant),
        chassisType: toText(form.chassisType),
        engineVolume: toNumber(form.engineVolume),
        enginePower: toNumber(form.enginePower),
        mileage: toNumber(form.mileage)
      }

      const response = await fetch(`${BASE_URL}/vehicles/manual`, {
        method: "POST",
        headers: authHeaders(),
        body: JSON.stringify(body),
      });

      if(!checkTokenValidity(response, navigation)) return;

      if (!response.ok) {
        const responseBody = await response.json();
        setErrors(Array.isArray(responseBody) ? responseBody : [responseBody.message]);
        return;
      }

      navigate("/vehicles");
    } catch (err) {
      setErrors(["Could not reach the server. Try again later."]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <Link to="/vehicles/add" className={`${buttons.round} ${buttons.backPosition}`} aria-label="Back">
        <img src={back} alt="" />
      </Link>
      <h2>Add Vehicle Manually</h2>
      <p>Fields marked with * are required. However, it is suggested you fill as many fields as possible.</p>

      <form className={`${forms.form} ${forms.formGrid}`} onSubmit={handleSubmit}>
        <div className={forms.field}>
          <label htmlFor="registrationNumber">Registration Number *</label>
          <input id="registrationNumber" name="registrationNumber" type="text" autoComplete="off" placeholder="AB12345" minLength={7} maxLength={7} value={form.registrationNumber} onChange={handleChange} required />
        </div>

        <div className={forms.field}>
          <label htmlFor="type">Type</label>
          <input id="type" name="type" type="text" autoComplete="off" placeholder="Car/Motorcycle/Van" value={form.type} onChange={handleChange} />
        </div>

        <div className={forms.field}>
          <label htmlFor="make">Make *</label>
          <input id="make" name="make" type="text" autoComplete="off" placeholder="AUDI, Toyota, BMW etc." value={form.make} onChange={handleChange} required />
        </div>

        <div className={forms.field}>
          <label htmlFor="model">Model *</label>
          <input id="model" name="model" type="text" autoComplete="off" placeholder="E-tron, Yaris, M4 etc." value={form.model} onChange={handleChange} required />
        </div>

        <div className={forms.field}>
          <label htmlFor="modelYear">Model Year</label>
          <input id="modelYear" name="modelYear" type="number" autoComplete="off" placeholder="2010" min={1886} max={new Date().getFullYear() + 1} value={form.modelYear} onChange={handleChange} />
        </div>

        <div className={forms.field}>
          <label htmlFor="color">Color</label>
          <input id="color" name="color" type="text" autoComplete="off" placeholder="Black, Grey, Red etc." value={form.color} onChange={handleChange} />
        </div>

        <div className={forms.field}>
          <label htmlFor="fuelType">Fuel type</label>
          <input id="fuelType" name="fuelType" type="text" autoComplete="off" placeholder="Electric, Petrol etc." value={form.fuelType} onChange={handleChange} />
        </div>

        <div className={forms.field}>
          <label htmlFor="vin">VIN Number</label>
          <input id="vin" name="vin" type="text" autoComplete="off" placeholder="XXXXXXXX0XX000000" minLength={17} maxLength={17} value={form.vin} onChange={handleChange} />
        </div>

        <div className={forms.field}>
          <label htmlFor="variant">Variant</label>
          <input id="variant" name="variant" type="text" autoComplete="off" value={form.variant} onChange={handleChange} />
        </div>

        <div className={forms.field}>
          <label htmlFor="chassisType">Chassis type</label>
          <input id="chassisType" name="chassisType" type="text" autoComplete="off" value={form.chassisType} onChange={handleChange} />
        </div>

        <div className={forms.field}>
          <label htmlFor="engineVolume">Engine Volume</label>
          <input id="engineVolume" name="engineVolume" type="number" autoComplete="off" step="any" min={0} value={form.engineVolume} onChange={handleChange} />
        </div>

        <div className={forms.field}>
          <label htmlFor="enginePower">Engine Power</label>
          <input id="enginePower" name="enginePower" type="number" autoComplete="off" step="any" min={0} value={form.enginePower} onChange={handleChange} />
        </div>

        <div className={forms.field}>
          <label htmlFor="mileage">Mileage</label>
          <input id="mileage" name="mileage" type="number" autoComplete="off" step="any" min={0} value={form.mileage} onChange={handleChange} />
        </div>

        <button type="submit" className={`${buttons.primary} ${forms.submit}`} disabled={loading}>
          {loading ? "Adding..." : "Add vehicle"}
        </button>

        {errors.length > 0 && (
          <ul className={`${forms.error} ${forms.span}`}>
            {errors.map((message) => <li key={message}>{message}</li>)}
          </ul>
        )}
      </form>
    </>
  )
}

export default AddManual;