import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import styles from "./Charts.module.css"

function FuelChart({ data, currency }) {
    return (
        <div className={styles.chart}>
            <h3>Fuel price per litre</h3>

            <ResponsiveContainer width="100%" height={300}>
                <LineChart data={data}>
                    <XAxis dataKey="date" />
                    <YAxis width={80} tickFormatter={(value) => currency.format(value)} />
                    <Tooltip formatter={(value) => currency.format(value)} />

                    <Line
                        type="monotone"
                        dataKey="price"
                        name="Price per litre"
                        stroke="#4baf55"
                        strokeWidth={2}
                    />
                </LineChart>
            </ResponsiveContainer>
        </div>
    )
}

export default FuelChart;