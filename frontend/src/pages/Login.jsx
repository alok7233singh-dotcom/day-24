import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from"../api/api";

function Login() {
    const[form,setForm]=useState({email:"",password:""});
    const navigate = useNavigate();
    const handleChange= (e) =>{
        const newform ={...form,[e.target.name]:e.target.value};
        setForm(newform);
    };

    const handleLogin = async (e) => {
        e.preventDefault();
        try{
            const res = await api.post("/auth/login",form);
            localStorage.setItem("token",res.data.token);
            alert(res.data.message);
            navigate("/dashboard");
        }catch(err){
            alert(err.response?.data?.message || "login failed");
            console.log("unable to login",err);
        }
    };
  return (
    <div className="min-h-screen  flex item-center justify-center bg-gray-100">
      <form className="bg-white p-4 rounded-xl shadow-96" onSubmit={handleLogin}>
        <h1 className="text-2xl font-bold nb-4">LOGIN</h1>
        <input
          type="email"
          name="email"
          placeholder="ENETR YOUR EMAIL"
          className="w-full border p-2  mb-3 rounded" onChange={handleChange}
        />
        <input
          type="password"
          name="password"
          placeholder="ENTER YOUR PASSWORD"
          className="w-full border p-2 mb-3 rounder" onChange={handleChange}
        />
        <button className="bg-black text-white w-full py-2 rounded-full">
          LOGIN
        </button>
      </form>
    </div>
  );
}

export default Login;
