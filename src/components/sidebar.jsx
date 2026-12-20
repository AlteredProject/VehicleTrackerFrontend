import { NavLink } from "react-router";
import { SidebarWebs } from "../assets/webpaths/BackgroundWebs";
import { logout, getUsername } from "../services/auth";

import styles from "./layouts/MainLayout.module.css";

import logo from "../assets/svgs/logo.svg";
import logoSmall from "../assets/svgs/logoSmall.svg";
import carIcon from "../assets/icons/car.png";
import signOutIcon from "../assets/icons/sign-out.png";
import infoIcon from "../assets/icons/info.png";
import settingsIcon from "../assets/icons/settings.png";
import AvatarIcon from "./icons/AvatarIcon.jsx";

function navClass({ isActive }) {
  return isActive ? `${styles.menuItem} ${styles.active}` : styles.menuItem;
}

function Sidebar() {
    return (
        <nav className={styles.sidebar}>
        <div className={styles.sidebarContent}>

          <picture >
            <source media="(max-width: 600px)" srcSet={logoSmall} />
            <img className={styles.logo} src={logo} alt="Vehicle Tracker" />
          </picture>
          
          <div className={styles.userProfile}>
            <div className={styles.avatar}>
              <AvatarIcon size={24} />
            </div>

            <span className={`${styles.username} ${styles.label}`}>{getUsername()}</span>
          </div>

          <div className={styles.menu}>
            <NavLink to="/vehicles" className={navClass}>
              <img className={styles.menuIcon} src={carIcon} alt="Vehicles" />
              <span className={styles.label}>VEHICLES</span>
            </NavLink>
            <NavLink to="/" className={navClass} onClick={logout}>
              <img className={styles.menuIcon} src={signOutIcon} alt="Logout" />
              <span className={styles.label}>LOG OUT</span>
            </NavLink>
          </div>

          <div className={`${styles.menu} ${styles.menuBottom}`}>
            <NavLink to="/about" className={navClass}>
              <img className={styles.menuIcon} src={infoIcon} alt="About" />
              <span className={styles.label}>ABOUT</span>
            </NavLink>

            <NavLink to="/settings" className={navClass}>
              <img className={styles.menuIcon} src={settingsIcon} alt="Settings" />
              <span className={styles.label}>SETTINGS</span>
            </NavLink>
          </div>

        </div>

        <SidebarWebs />
      </nav>
    )
}

export default Sidebar;