import BASE_URL from "../config/api";

import { useState, useEffect } from "react";
import { NavLink, useNavigate, useParams, useSearchParams } from "react-router";
import { checkTokenValidity, authHeaders } from "../services/auth";

import styles from "./VehicleStatistics.module.css"
import forms from "../styles/forms.module.css";

import StatisticsCard from "../components/statisticsCard";
import ExpensesChart from "../components/charts/ExpensesChart";
import FuelChart from "../components/charts/FuelChart";
import MileageChart from "../components/charts/MileageChart";
import VehicleInfoCard from "../components/VehicleInfoCard";

const PERIODS = [
  { value: "WEEK", label: "Week" },
  { value: "MONTH", label: "Month" },
  { value: "YEAR", label: "Year" },
  { value: "ALL", label: "All time" },
];

const currency = new Intl.NumberFormat("da-DK", {
  style: "currency",
  currency: "DKK",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2
});

function VehicleStatistics() {
  const navigate = useNavigate();
  const { vehicleId } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const period = searchParams.get("period") ?? "MONTH";
  const [vehicle, setVehicle] = useState(null);
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  function changePeriod(newPeriod) {
    setSearchParams(prev => {
      const params = new URLSearchParams(prev);
      params.set("period", newPeriod);
      return params;
    });
  }

  useEffect(() => {
    let ignore = false;
    setLoading(true);
    setError("");

    async function load() {
      try {
        const response = await fetch(`${BASE_URL}/vehicles/${vehicleId}/statistics?period=${period}`, {
          headers: authHeaders()
        })

        if (!checkTokenValidity(response, navigate)) return;

        const body = await response.json();
        if (ignore) return;

        if (!response.ok) {
          setError(body.message);
          return;
        }
        setStats(body);
      } catch (err) {
        if (!ignore) setError("Could not reach the server.");
      } finally {
        if (!ignore) setLoading(false);
      }
    }
    load();

    return () => { ignore = true; };
  }, [vehicleId, period]);

  useEffect(() => {
    setLoading(true);
    setError("");

    async function loadVehicle() {
      try {
        const response = await fetch(`${BASE_URL}/vehicles/${vehicleId}`, {
          method: "GET",
          headers: authHeaders()
        })

        if (!checkTokenValidity(response, navigate)) return;

        const body = await response.json();

        if (!response.ok) {
          setError(body.message);
          return;
        }

        setVehicle(body);
      } catch (err) {
        setError("Could not reach the server.");
      } finally {
        setLoading(false);
      }
    }

    loadVehicle();
  }, [vehicleId, navigate]);

  if (error && !stats) {
    return (
      <>
        <div className={styles.header}>
          <h2>Vehicle Statistics</h2>
          <p className={forms.error}>{error}</p>
        </div>
      </>
    )
  }

  if (!stats || loading) {
    return (
      <>
        <div className={styles.header}>
          <h2>Vehicle Statistics</h2>
          <p>Loading...</p>
        </div>
      </>
    )
  }

  function formatDate(date) {
    const [year, month, day] = date;
    return `${day}/${month}`;
  }

  function getExpenseData(dataPoints, period) {
    const grouped = new Map();

    dataPoints.forEach(point => {
      const [year, month, day] = point.date;

      const key = ["WEEK", "MONTH"].includes(period) ? `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}` : `${year}-${String(month).padStart(2, "0")}`;

      if (!grouped.has(key)) {
        grouped.set(key, {
          date: key,
          fuel: 0,
          maintenance: 0
        });
      }

      const entry = grouped.get(key);

      entry.fuel += point.fuelExpenses;
      entry.maintenance += point.maintenanceExpenses;
    });

    return Array.from(grouped.values())
      .sort((a, b) => a.date.localeCompare(b.date))
      .map(entry => {
        const [year, month, day] = entry.date.split("-");

        return {
          ...entry,
          date: day ? `${day}/${month}` : new Date(Number(year), Number(month) - 1)
            .toLocaleDateString("en-GB", { month: "short", year: "numeric" })
        };
      });
  }

  const expenseData = getExpenseData(
    stats.expenses.dataPoints,
    period
  );

  const fuelData = stats?.fuel.dataPoints.map(point => ({
    date: formatDate(point.date),
    litres: point.litres,
    price: point.pricePerLitre,
    cost: point.totalPrice
  })) ?? [];

  const mileageData = stats?.mileage.dataPoints.map(point => ({
    date: formatDate(point.date),
    mileage: point.mileage
  })) ?? [];

  return (
    <>
      <div className={styles.header}>
        <div>
          <h2>Vehicle Statistics</h2>
          <p>View your vehicle statistics</p>
        </div>

        <div className={styles.periods}>
          <h3>Sort By:</h3>
          {PERIODS.map((p) => (
            <button key={p.value} type="button" className={p.value === period ? styles.periodActive : styles.period} onClick={() => changePeriod(p.value)}>
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.summary}>
        <StatisticsCard title="Total expenses" value={currency.format(stats.expenses.totalExpenses)} />
        <StatisticsCard title="Total Fuel expenses" value={currency.format(stats.expenses.fuelExpenses)} />
        <StatisticsCard title="Total Maintenance expenses" value={currency.format(stats.expenses.maintenanceExpenses)} />
        <StatisticsCard title="Average monthly expenses" value={currency.format(stats.expenses.averageMonthlyExpenses)} />

        <StatisticsCard title="Total fuel" value={`${stats.fuel.totalLitres.toFixed(2)} L`} />
        <StatisticsCard title="Average fuel price" value={`${currency.format(stats.fuel.averagePricePerLitre)}/L`} />
        {/* <StatisticsCard title="Current mileage" value={`${stats.mileage.currentMileage.toLocaleString("da-DK")} km`} /> */}
      </div>

      <div className={styles.graphs}>
        <ExpensesChart data={expenseData} />

        <FuelChart data={fuelData} currency={currency} />

        <MileageChart data={mileageData} />
      </div>

      <div>
        <VehicleInfoCard vehicle={vehicle} mileage={`${stats.mileage.currentMileage.toLocaleString("da-DK")} km`}/>
      </div>
    </>
  )
}

export default VehicleStatistics;