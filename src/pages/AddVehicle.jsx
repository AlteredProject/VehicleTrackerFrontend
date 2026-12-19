import BASE_URL from "../config/api";

import { checkTokenValidity, authHeaders } from "../services/auth";
import { useState } from "react";
import { Link, useNavigate } from "react-router";
import buttons from "../styles/buttons.module.css";
import forms from "../styles/forms.module.css";

import back from "../assets/icons/arrow.png";

function AddVehicle() {
  const navigate = useNavigate();

  const [registrationNumber, setRegistrationNumber] = useState("");
  const [vehicle, setVehicle] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [notFound, setNotFound] = useState(false);

  async function handleLookup(event) {
    event.preventDefault();
    setError("");
    setNotFound(false);
    setLoading(true);

    try {
      const lookupResult = await fetch(`${BASE_URL}/vehicles/lookup`, {
        method: "POST",
        headers: authHeaders(),
        body: JSON.stringify({ registrationNumber: registrationNumber.trim() }),
      });

      if(!checkTokenValidity(lookupResult, navigate)) return;

      const lookup = await lookupResult.json();

      if (!lookupResult.ok) {
        setError(lookup.message);
        return;
      }

      if (!lookup.found) {
        setNotFound(true);
        return;
      }

      setVehicle(lookup.vehicle)
    } catch (err) {
      console.log(err);
      setError("Could not reach the server.");
    } finally {
      setLoading(false);
    }
  }

  async function handleConfirm(event) {
    const confirmResult = await fetch(`${BASE_URL}/vehicles`, {
      method: "POST",
      headers: authHeaders(),
      body: JSON.stringify(vehicle),
    });

    if(!checkTokenValidity(confirmResult, navigation)) return;

    if (!confirmResult.ok) {
      const saveBody = await confirmResult.json();
      setError(saveBody.message);
      return;
    }

    navigate("/vehicles");
  }

  function handleManual() {
    navigate("/vehicles/add/manual", { state: { registrationNumber } });
    return;
  }

  if (vehicle) {
    return (
      <>
        <Link to="/vehicles" className={`${buttons.round} ${buttons.backPosition}`} aria-label="Back">
          <img src={back} alt="" />
        </Link>
        <h2>Vehicle Found:</h2>
        <p>{vehicle.make} {vehicle.model} | {vehicle.model_year}</p>
        <h3>Is this correct?</h3>
        <button className={buttons.primary} onClick={handleConfirm}>Yes, add it</button>
        <button className={buttons.secondary} onClick={() => setVehicle(null)}>No, try again</button>
      </>
    )
  }

  if (notFound) {
    return (
      <>
        <Link to="/vehicles" className={`${buttons.round} ${buttons.backPosition}`} aria-label="Back">
          <img src={back} alt="" />
        </Link>
        <h2>No Vehicle Found</h2>
        <button className={buttons.secondary} onClick={() => setNotFound(false)}>Try again</button>
        <button className={buttons.secondary} onClick={handleManual} >Add manually</button>
      </>
    )
  }

  return (
    <>
      <Link to="/vehicles" className={`${buttons.round} ${buttons.backPosition}`} aria-label="Back">
        <img src={back} alt="" />
      </Link>
      <h2>Find with registrationnumber</h2>

      <form className={forms.form} onSubmit={handleLookup}>
        <div className={forms.field}>
          <input id="registrationNumber" name="registrationNumber" type="text" autoComplete="off" placeholder="AB12345" minLength={7} maxLength={7} value={registrationNumber} onChange={(event) => setRegistrationNumber(event.target.value)} required />
        </div>

        {error && <p className={forms.error}>{error}</p>}

        <button type="submit" className={buttons.primary} disabled={loading}>
          {loading ? "Searching..." : "Find vehicle"}
        </button>
      </form>
    </>
  )
}

export default AddVehicle;