import { NavLink } from "react-router";
import buttons from "../styles/buttons.module.css";
import styles from "./Home.module.css"

function Home() {
  return (
    <>
      <h1>Welcome</h1>

      <p className={styles.subtitle}>Track and manage your vehicles</p>

      <NavLink to="/login" className={buttons.primary}>Login</NavLink>

      <p className={styles.divider}>Don't have an account yet?</p>

      <NavLink to="/createuser" className={buttons.primary}>Create account</NavLink>
    </>
  )
}

export default Home;