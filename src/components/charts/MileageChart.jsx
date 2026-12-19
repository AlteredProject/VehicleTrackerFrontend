import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import styles from "./Charts.module.css"

function MileageChart({ data }) {
  const minMileage = data.length ? Math.min(...data.map(point => point.mileage)) : 0;
  const maxMileage = data.length ? Math.max(...data.map(point => point.mileage)) : 0;

  return (
    <div className={styles.chart}>
      <h3>Mileage over time</h3>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <XAxis dataKey="date" />
          <YAxis width={80} domain={[minMileage - 1000, maxMileage + 100]} />
          <Tooltip />

          <Line
            type="monotone"
            dataKey="mileage"
            name="Mileage"
            stroke="#4baf55"
            strokeWidth={2}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}

export default MileageChart;