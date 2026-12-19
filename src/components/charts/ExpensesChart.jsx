
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    Legend,
    CartesianGrid,
    ResponsiveContainer
} from "recharts";

import styles from "./Charts.module.css";

const currency = new Intl.NumberFormat("da-DK", {
    style: "currency",
    currency: "DKK",
    maximumFractionDigits: 0
});

function ExpensesChart({ data }) {
    return (
        <div className={styles.chart}>
            <h3>Expenses over time</h3>

            <ResponsiveContainer width="100%" height={300}>
                <BarChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" />

                    <XAxis dataKey="date" />

                    <YAxis width={80} tickFormatter={(value) => `${value.toLocaleString("da-DK")} kr`} />

                    <Tooltip formatter={(value) => currency.format(value)} />

                    <Legend />

                    <Bar maxBarSize={60} dataKey="fuel" name="Fuel" stackId="expenses" fill="#4baf55" />

                    <Bar maxBarSize={60} dataKey="maintenance" name="Maintenance" stackId="expenses" fill="#e5a13b" />
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
}

export default ExpensesChart;
