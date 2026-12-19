import styles from "./VehicleInfoCard.module.css";

function VehicleInfoCard({ vehicle, mileage }) {

  const information = [
    ["Registration", vehicle.registrationNumber],
    ["Status", vehicle.status],
    ["VIN", vehicle.vin],
    ["Type", vehicle.type],
    ["Make", vehicle.make],
    ["Model", vehicle.model],
    ["Variant", vehicle.variant],
    ["Chassis type", vehicle.chassisType],
    ["Model year", vehicle.modelYear],
    ["Color", vehicle.color],
    ["Fuel type", vehicle.fuelType],
    ["Engine volume", vehicle.engineVolume != null ? `${vehicle.engineVolume} cc` : null],
    ["Engine power", vehicle.enginePower != null ? `${vehicle.enginePower} kW` : null],
    ["Mileage", mileage]
  ];

  return (
    <div className={styles.infoCard}>
      <h3>Vehicle Information</h3>

      <div className={styles.infoGrid}>
        {information.map(([label, value]) => (
          <div className={styles.infoItem} key={label}>
            <span>{label}</span>
            <p>{value || "Unknown"}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default VehicleInfoCard;