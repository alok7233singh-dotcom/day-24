import { useNavigate } from "react-router-dom";
import api from "../api/api";
import React, { useState } from "react";

function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const navigate = useNavigate();
  const handleChange = (e) => {
    const newform = { ...form, [e.target.name]: e.target.value };
    setForm(newform);
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/auth/register", form);
      alert(res.data.message);
      navigate("/");
    } catch (err) {
      alert(err.response?.data?.message || "register failed");
      console.log("unable to register", err);
    }
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        className="bg-white p-6 rounded-xl shadow-96"
        onSubmit={handleRegister}
      >
        <h1 className="text-2xl text-center font-bold mb-4"> REGISTER</h1>
        <input
          type="text"
          name="name"
          placeholder="ENTER YOUR NAME"
          className="w-full p-2 border rounder mb-3"
          onChange={handleChange}
        />
        <input
          type="email"
          name="email"
          placeholder="ENTER YOUR EMAIL"
          className="w-full p-2 border rounder mb-3"
          onChange={handleChange}
        />
        <input
          type="password"
          name="password"
          placeholder="ENTER YOUR PASSWORD"
          className="w-full p-2 border rounder mb-3"
          onChange={handleChange}
        />
        <button className="w-full bg-black text-white py-2 rounded-full text-2xl">
          REGISTER
        </button>
      </form>
    </div>
  );
}

export default Register;
