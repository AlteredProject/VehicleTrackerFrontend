import BASE_URL from "../config/api";

import { useState, useEffect } from "react";
import { NavLink } from "react-router";
import { checkTokenValidity, authHeaders } from "../services/auth";

import styles from "./Vehicles.module.css"
import buttons from "../styles/buttons.module.css";
import forms from "../styles/forms.module.css";

import VehicleCard from "../components/vehicleCard";

import grid2x2 from "../assets/icons/2by2.png";
import grid3x3 from "../assets/icons/3by3.png";

function Vehicles() {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [collumns, setCollumns] = useState(2);

  function handleCollumns() {
    setCollumns(collumns === 2 ? 3 : 2)
  }

  useEffect(() => {
    async function loadVehicles() {
      try {
        const response = await fetch(`${BASE_URL}/vehicles`, {
          method: "GET",
          headers: authHeaders()
        });

        if (!checkTokenValidity(response, navigation)) return;

        if (!response.ok) {
          const body = await response.json();
          setError(body.message);
          return;
        }

        setVehicles(await response.json());
      } catch (err) {
        console.error(err);
        setError("Could not reach the server.");
      } finally {
        setLoading(false)
      }
    }

    loadVehicles();
  }, []);

  if (loading) {
    return <p>Loading...</p>;
  }

  if (error) {
    return <p className={forms.error}>{error}</p>;
  }

  return (
    <>
      <div className={styles.header}>
        <div>
          <h2>Dashboard</h2>
          <p>Manage your vehicles and add entries</p>
        </div>

        <button type="button" className={`${buttons.round} ${styles.gridToggle}`} onClick={handleCollumns} aria-label="Change Grid Size">
          <img src={collumns === 2 ? grid2x2 : grid3x3} alt="" />
        </button>
      </div>

      <div className={styles.grid} style={{ "--collumns": collumns }}>
        {vehicles.map((vehicle) => (
          <VehicleCard key={vehicle.vehicleId} vehicle={vehicle} />
        ))}

        <NavLink to="/vehicles/add" className={`${styles.card} ${styles.addCard}`}>
          + Add vehicle
        </NavLink>
      </div>
    </>
  )
}

export default Vehicles;