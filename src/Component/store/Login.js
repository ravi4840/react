import React, { useState, useContext } from "react";
import './Auth.css'
import { AuthContext } from "./Authcontext";


function Login() {

  const [name, setName] = useState("");

  const {
    user,
    login,
    logout
  } = useContext(AuthContext);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (name.trim()) {
      login(name);
      setName("");
    }
  };

  return (
    <div className="auth-container">

      {!user ? (

        <div className="auth-card">
          <h1>🔐 Login</h1>

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Enter Name"
              value={name}
              onChange={(e) =>
                setName(e.target.value)
              }
            />

            <button type="submit">
              Login
            </button>
          </form>
        </div>

      ) : (

        <div className="auth-card">
          <h1>Welcome 🎉</h1>

          <h2>{user.name}</h2>

          <button onClick={logout}>
            Logout
          </button>
        </div>

      )}
    </div>
  );
}

export default Login;