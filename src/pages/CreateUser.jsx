import BASE_URL from "../config/api";

import { useState } from "react";
import { Link, useNavigate } from "react-router";
import buttons from "../styles/buttons.module.css";
import forms from "../styles/forms.module.css";

import back from "../assets/icons/arrow.png";

function CreateUser() {
  const [form, setForm] = useState({ username: "", email: "", phone: "", password: "", passwordRepeat: "" });
  const [errors, setErrors] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  function handleChange(event) {
    const { name, value } = event.target;
    setForm({ ...form, [name]: value });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setErrors([]);

    if (form.password !== form.passwordRepeat) {
      setErrors(["Passwords must match"]);
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`${BASE_URL}/users`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if(!response.ok) {
        setErrors(await response.json());
        return;
      }

      navigate("/login", {
        state: { message: "Account created! Please log in." },
      });
    } catch (err) {
      setErrors(["Could not reach the server. Try again later."]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <Link to="/" className={`${buttons.round} ${buttons.backPosition}`} aria-label="Back">
        <img src={back} alt="" />
      </Link>
      <h2>Create an account</h2>

      <form className={forms.form} onSubmit={handleSubmit}>
        <div className={forms.field}>
          <label htmlFor="username">Username</label>
          <input id="username" name="username" type="text" autoComplete="username" minLength={6} maxLength={20} value={form.username} onChange={handleChange} required />
        </div>

        <div className={forms.field}>
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" autoComplete="email" value={form.email} onChange={handleChange} required />
        </div>

        <div className={forms.field}>
          <label htmlFor="phone">Phone number</label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" pattern="[0-9]{8}" title="8 digits" value={form.phone} onChange={handleChange} required />
        </div>

        <div className={forms.field}>
          <label htmlFor="password">Password</label>
          <input id="password" name="password" type="password" autoComplete="new-password" minLength={8} maxLength={20} value={form.password} onChange={handleChange} required />
        </div>

        <div className={forms.field}>
          <label htmlFor="passwordRepeat">Repeat Password</label>
          <input id="passwordRepeat" name="passwordRepeat" type="password" autoComplete="new-password" value={form.passwordRepeat} onChange={handleChange} required />
        </div>

        {errors.length > 0 && (
          <ul className={forms.error}>
            {errors.map((message) => <li key={message}>{message}</li>)}
          </ul>
        )}

        <button type="submit" className={buttons.primary} disabled={loading}>
          {loading ? "Creating..." : "Create account"}
        </button>
      </form>

    </>
  )
}

export default CreateUser;