import React, { useState } from "react";
import { Link } from "react-router-dom";

function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = (e) => {
  e.preventDefault();

  if (!email || !password) {
    alert("Please fill all fields");
    return;
  }

  // Save to local storage
  localStorage.setItem("user", JSON.stringify({ email, password }));

  alert("Registered Successfully 🎉");
};


  return (
    <div style={{
      display:"flex",
      justifyContent:"center",
      alignItems:"center",
      height:"100vh"
    }}>
      <div style={{
        width:"400px",
        padding:"30px",
        borderRadius:"10px",
        boxShadow:"0px 0px 10px gray"
      }}>
        <h2>Create Account</h2>

        <form onSubmit={handleRegister}>
          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
            style={{width:"100%", padding:"10px", marginTop:"10px"}}
          />

          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
            style={{width:"100%", padding:"10px", marginTop:"10px"}}
          />

          <button
            type="submit"
            style={{
              width:"100%", 
              padding:"10px",
              marginTop:"10px",
              background:"rgb(94, 99, 243)",
              color:"white",
              border:"none"
            }}>
            Register
          </button>
        </form>

        <p>
          Already have an account? <Link to="/">Login</Link>
        </p>
      </div>
    </div>
  );
}

export default Register;
