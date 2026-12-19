import { Outlet } from "react-router";
import { FullscreenWebs } from "../../assets/webpaths/BackgroundWebs";
import logo from "../../assets/svgs/logo.svg"
import styles from "./FrontLayout.module.css";

export default function FrontLayout() {
  return (
    <main className={styles.front}>
      <img className={styles.logo} src={logo} alt="Vehicle Tracker" />

      <div className={styles.glass}>
        <Outlet />
      </div>
      
      <FullscreenWebs />
    </main>
  )
}