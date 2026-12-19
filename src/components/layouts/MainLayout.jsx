import { Outlet } from "react-router";
import { DashboardWebs } from "../../assets/webpaths/BackgroundWebs";


import styles from "./MainLayout.module.css";

import Sidebar from "../sidebar.jsx";


export default function MainLayout() {

  return (
    <div className={styles.layout}>
      <Sidebar />

      <main className={styles.mainContent}>
        <DashboardWebs />

        <div className={styles.mainScroll}>
          <Outlet />
        </div>
      </main>
    </div>
  );
}