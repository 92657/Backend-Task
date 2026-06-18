import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();
   const handleLogin = () => {
    const data = {
      Email: email,
      Password: password,
    };
    axios.post("http://localhost:2921/Routes/Login",data)
     .then((res) => {
        alert("Login Successfull");
        navigate("/dashboard");
      })
      .catch((err) => {
        console.log(err);
        alert("Registration Failed");
      });
  };
  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">
      <form
        
        className="bg-white p-8 rounded-lg shadow-md w-96"
      >
        <h1 className="text-3xl font-bold mb-6 text-center">Login</h1>

        <input
          type="email"
          placeholder="Email"
          className="w-full border p-3 mb-4 rounded"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full border p-3 mb-4 rounded"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
        type="button"
        onClick={handleLogin}
          className="w-full bg-green-500 text-white p-3 rounded"
        >
          Login
        </button>
      </form>
    </div>
  );
}

export default Login;