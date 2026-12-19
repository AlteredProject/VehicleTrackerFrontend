import styles from "./statisticsCard.module.css";

function StatisticsCard({ title, value }) {
  return (
    <div className={styles.statCard}>
      <p>{title}</p>
      <h3>{value}</h3>
    </div>
  );
}

export default StatisticsCard;