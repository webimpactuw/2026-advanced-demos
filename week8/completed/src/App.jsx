import { useState } from "react";
import "./App.css";

const STORAGE_KEY = "contactForm";

const emptyForm = {
  name: "",
  email: "",
  country: "",
  message: "",
};

function loadForm() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved === null) {
    return emptyForm;
  }
  return JSON.parse(saved);
}

function App() {
  const [formData, setFormData] = useState(loadForm);

  function handleChange(e) {
    const { name, value } = e.target;
    const updated = { ...formData, [name]: value };
    setFormData(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  }

  function handleClear() {
    setFormData(emptyForm);
    localStorage.removeItem(STORAGE_KEY);
  }

  return (
    <main className="page">
      <form className="card" onSubmit={(e) => e.preventDefault()}>
        <h1>Contact Form</h1>
        <p className="subtitle">Fill this out, then try refreshing the page.</p>

        <label>
          Name
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Name Here"
          />
        </label>

        <label>
          Email
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="example@gmail.com"
          />
        </label>

        <label>
          Country
          <select name="country" value={formData.country} onChange={handleChange}>
            <option value="">Select a country</option>
            <option value="United States of America">United States of America</option>
            <option value="Canada">Canada</option>
            <option value="Mexico">Mexico</option>
            <option value="United Kingdom">United Kingdom</option>
            <option value="Japan">Japan</option>
          </select>
        </label>

        <label>
          Message
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            rows="4"
            placeholder="Write something..."
          />
        </label>

        <button type="button" onClick={handleClear}>
          Clear Form
        </button>
      </form>
    </main>
  );
}

export default App;