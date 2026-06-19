import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const navigate = useNavigate();
   const Register = () => {
    
    axios.post("http://localhost:2921/Routes/Register", {
      Name: form.name,
      Email: form.email,
      Password: form.password,
    })
     .then((res) => {
        alert("Registration Successfull");
        navigate("/login");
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
        <h1 className="text-3xl font-bold mb-6 text-center">Register</h1>

        <input
          type="text"
          placeholder="Name"
          className="w-full border p-3 mb-4 rounded"
          onChange={(e) =>
            setForm({ ...form, name: e.target.value })
          }
        />

        <input
          type="email"
          placeholder="Email"
          className="w-full border p-3 mb-4 rounded"
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full border p-3 mb-4 rounded"
          onChange={(e) =>
            setForm({ ...form, password: e.target.value })
          }
        />

        <button
         type="button"
        onClick={Register}
          className="w-full bg-blue-500 text-white p-3 rounded"
        >
          Register
        </button>
      </form>
    </div>
  );
}

export default Register;