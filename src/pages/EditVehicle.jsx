import BASE_URL from "../config/api";

import { checkTokenValidity, authHeaders } from "../services/auth";
import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation, useParams } from "react-router";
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

function EditVehicle() {
  const navigate = useNavigate();
  const { vehicleId } = useParams();
  const location = useLocation();

  const [vehicle, setVehicle] = useState(null);
  const [form, setForm] = useState({ registrationNumber: "", type: "", make: "", model: "", modelYear: "", color: "", fuelType: "", vin: "", variant: "", chassisType: "", engineVolume: "", enginePower: "", mileage: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    let ignore = false;
    setError("");

    async function loadVehicle() {
      try {
        const response = await fetch(`${BASE_URL}/vehicles/${vehicleId}`, {
          method: "GET",
          headers: authHeaders()
        });

        if (!checkTokenValidity(response, navigate)) return;

        if (ignore) return;

        if (!response.ok) {
          const body = await response.json();
          setError(body.message);
          return;
        }
        const data = await response.json();
        if (ignore) return;

        setVehicle(data);

        setForm({
          registrationNumber: data.registrationNumber ?? "",
          type: data.type ?? "",
          make: data.make ?? "",
          model: data.model ?? "",
          modelYear: data.modelYear ?? "",
          color: data.color ?? "",
          fuelType: data.fuelType ?? "",
          vin: data.vin ?? "",
          variant: data.variant ?? "",
          chassisType: data.chassisType ?? "",
          engineVolume: data.engineVolume ?? "",
          enginePower: data.enginePower ?? "",
          mileage: data.mileage ?? ""
        });
      } catch (err) {
        console.error(err);
        setError("Could not reach the server.");
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    loadVehicle();

    return () => { ignore = true; };
  }, [vehicleId]);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm({ ...form, [name]: value });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    setSubmitting(true);

    try {
      const body = {
        type: toText(form.type),
        make: form.make.trim(),
        model: form.model.trim(),
        modelYear: toNumber(form.modelYear),
        color: toText(form.color),
        fuelType: toText(form.fuelType),
        variant: toText(form.variant),
        chassisType: toText(form.chassisType),
        engineVolume: toNumber(form.engineVolume),
        enginePower: toNumber(form.enginePower),
        mileage: toNumber(form.mileage)
      }

      const response = await fetch(`${BASE_URL}/vehicles/${vehicleId}`, {
        method: "PATCH",
        headers: authHeaders(),
        body: JSON.stringify(body),
      });

      if (!checkTokenValidity(response, navigate)) return;

      if (!response.ok) {
        const responseBody = await response.json();
        setError(responseBody.message);
        return;
      }

      navigate("/vehicles");
    } catch (err) {
      setError("Could not reach the server. Try again later.");
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) {
    return (
      <p>Loading...</p>
    )
  }

  if (!vehicle) {
    return (
      <p className={forms.error}>{error || "Vehicle not found"}</p>
    )
  }

  return (
    <>
      <Link to="/vehicles" className={`${buttons.round} ${buttons.backPosition}`} aria-label="Back">
        <img src={back} alt="" />
      </Link>
      <h2>Edit {vehicle.make} {vehicle.model}</h2>
      <p>Update the information for your vehicle, change the fields you want to update</p>

      <form className={`${forms.form} ${forms.formGrid}`} onSubmit={handleSubmit}>
        <div className={forms.field}>
          <label htmlFor="registrationNumber">Registration Number</label>
          <input id="registrationNumber" name="registrationNumber" type="text" autoComplete="off" value={form.registrationNumber} readOnly />
        </div>

        <div className={forms.field}>
          <label htmlFor="type">Type</label>
          <input id="type" name="type" type="text" autoComplete="off" value={form.type} onChange={handleChange} />
        </div>

        <div className={forms.field}>
          <label htmlFor="make">Make</label>
          <input id="make" name="make" type="text" autoComplete="off" value={form.make} onChange={handleChange} required />
        </div>

        <div className={forms.field}>
          <label htmlFor="model">Model</label>
          <input id="model" name="model" type="text" autoComplete="off" value={form.model} onChange={handleChange} required />
        </div>

        <div className={forms.field}>
          <label htmlFor="modelYear">Model Year</label>
          <input id="modelYear" name="modelYear" type="number" autoComplete="off" min={1886} max={new Date().getFullYear() + 1} value={form.modelYear} onChange={handleChange} />
        </div>

        <div className={forms.field}>
          <label htmlFor="color">Color</label>
          <input id="color" name="color" type="text" autoComplete="off" value={form.color} onChange={handleChange} />
        </div>

        <div className={forms.field}>
          <label htmlFor="fuelType">Fuel type</label>
          <input id="fuelType" name="fuelType" type="text" autoComplete="off" value={form.fuelType} onChange={handleChange} />
        </div>

        <div className={forms.field}>
          <label htmlFor="vin">VIN Number</label>
          <input id="vin" name="vin" type="text" autoComplete="off" value={form.vin} readOnly />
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

        <button type="submit" className={`${buttons.primary} ${forms.submit}`} disabled={submitting}>
          {submitting ? "Updating..." : "Update vehicle"}
        </button>

        {error && <p className={forms.error}>{error}</p>}

      </form>
    </>
  )
}

export default EditVehicle;