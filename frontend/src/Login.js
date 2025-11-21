import React, { useState } from "react";
import { auth, googleProvider } from "./firebase";
import { signInWithEmailAndPassword, signInWithPopup } from "firebase/auth";
import { Link, useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const loginUser = async () => {
    if (!email || !password) {
      alert("Email & Password required");
      return;
    }

    try {
      const userCred = await signInWithEmailAndPassword(auth, email, password);
      const token = await userCred.user.getIdToken();

      await fetch("http://localhost:5000/verifyToken", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token }),
      });

      alert("Login Successful");
      navigate("/");
    } catch (err) {
      alert(err.message);
    }
  };

  const googleLogin = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const token = await result.user.getIdToken();

      await fetch("http://localhost:5000/verifyToken", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token }),
      });

      alert("Google Login Successful");
      navigate("/");
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="container d-flex justify-content-center align-items-center vh-100">
      <div className="card p-4 shadow" style={{ width: "22rem" }}>
        <h3 className="text-center mb-4">Login</h3>

        <input type="email" className="form-control mb-3" placeholder="Email" onChange={(e) => setEmail(e.target.value)} />

        <input type="password" className="form-control mb-3" placeholder="Password" onChange={(e) => setPassword(e.target.value)}/>

        <button className="btn btn-success w-100 mb-2" onClick={loginUser}> Login</button>

        <div className="text-center my-2">OR</div>

        <button className="btn btn-outline-primary w-100" onClick={googleLogin}>Continue with Google</button>

        <p className="text-center mt-3"> Don't have an account? <Link to="/signup">Signup</Link> </p>
      </div>
    </div>
  );
}

export default Login;
