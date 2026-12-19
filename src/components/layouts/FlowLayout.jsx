import { Outlet } from "react-router";
import { CornerWebs } from "../../assets/webpaths/BackgroundWebs";
import logo from "../../assets/svgs/logo.svg";
import styles from "./FrontLayout.module.css";

export default function FlowLayout({ wide = false }) {
  return (
    <main className={styles.front}>
      <img className={styles.logo} src={logo} alt="Vehicle Tracker" />

      <div className={`${styles.glass} ${wide ? styles.glassWide : ""}`}>
        <Outlet />
      </div>
      
      <CornerWebs />
    </main>
  );
}