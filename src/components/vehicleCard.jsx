import { useState } from "react";
import { Link } from "react-router";

import styles from "../pages/Vehicles.module.css";
import buttons from "../styles/buttons.module.css";

import FuelIcon from "./icons/FuelIcon";
import MaintenanceIcon from "./icons/MaintenanceIcon";
import MileageIcon from "./icons/MileageIcon";
import editIcon from "../assets/icons/edit.png";

function VehicleCard({ vehicle }) {
  const [entryText, setEntryText] = useState("");

  return (
    <div className={styles.card}>
      <p>{vehicle.registrationNumber}</p>
      <p>{vehicle.make} {vehicle.model} | {vehicle.modelYear ?? "Unknown"}</p>

      <div className={styles.edit}>
        <Link to={`/vehicles/${vehicle.vehicleId}/edit`} className={buttons.round}>
          <img src={editIcon} alt="edit" />
        </Link>
      </div>

      <div className={styles.actions}>
        <Link to={`/vehicles/${vehicle.vehicleId}/statistics`} className={styles.statsLink}>
          View Statistics
        </Link>

        <h3>Add entry: {entryText}</h3>

        <div className={styles.entryRow}>
          <Link to={`/vehicles/${vehicle.vehicleId}/fuel-entries/add`} className={buttons.round} aria-label="Add fuel entry" onMouseEnter={() => setEntryText("Fuel")} onMouseLeave={() => setEntryText("")}>
            <FuelIcon size={22} />
          </Link>

          <Link to={`/vehicles/${vehicle.vehicleId}/maintenance-entries/add`} className={buttons.round} aria-label="Add maintenance entry" onMouseEnter={() => setEntryText("Maintenance")} onMouseLeave={() => setEntryText("")}>
            <MaintenanceIcon size={22} />
          </Link>

          <Link to={`/vehicles/${vehicle.vehicleId}/mileage-entries/add`} className={buttons.round} aria-label="Add mileage entry" onMouseEnter={() => setEntryText("Mileage")} onMouseLeave={() => setEntryText("")}>
            <MileageIcon size={22} />
          </Link>
        </div>
      </div>
    </div>
  );
}

export default VehicleCard;