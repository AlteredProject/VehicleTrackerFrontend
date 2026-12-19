import BASE_URL from "../config/api";

import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { saveLogin } from "../services/auth";
import buttons from "../styles/buttons.module.css";
import forms from "../styles/forms.module.css";

import back from "../assets/icons/arrow.png";

function Login() {
  const [form, setForm] = useState({ username: "", password: ""});
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  function handleChange(event) {
    const { name, value } = event.target;
    setForm({ ...form, [name]: value });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    setLoading(true);

    try {
      const response = await fetch(`${BASE_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const body = await response.json();

      if(!response.ok) {
        setError(body.message);
        return;
      }

      saveLogin(body.token, form.username);

      navigate("/vehicles", {
        state: { message: "Successfully logged in."},
      });
    } catch (err) {
      setError("Could not reach the server. Try again later.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <Link to="/" className={`${buttons.round} ${buttons.backPosition}`} aria-label="Back">
        <img src={back} alt="" />
      </Link>
      <h2>Login to your account</h2>

      <form className={forms.form} onSubmit={handleSubmit}>
        <div className={forms.field}>
          <label htmlFor="username">Username</label>
          <input id="username" name="username" type="text" autoComplete="username" value={form.username} onChange={handleChange} required />
        </div>

        <div className={forms.field}>
          <label htmlFor="password">Password</label>
          <input id="password" name="password" type="password" autoComplete="new-password" minLength={8} value={form.password} onChange={handleChange} required />
        </div>

        {error && <p className={forms.error}>{error}</p>}

        <button type="submit" className={buttons.primary}>
          Login
        </button>
      </form>
    </>
  )
}

export default Login;