import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

const Register = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/auth/register", formData);

      alert("Registration successful");

      navigate("/");
    } catch (error) {
      alert(error.response.data.message);
    }
  };

  // return (
  //   <div>
  //     <h1>Register</h1>

  //     <form onSubmit={handleSubmit}>
  //       <input
  //         type="text"
  //         name="name"
  //         placeholder="Name"
  //         onChange={handleChange}
  //       />

  //       <br />
  //       <br />

  //       <input
  //         type="email"
  //         name="email"
  //         placeholder="Email"
  //         onChange={handleChange}
  //       />

  //       <br />
  //       <br />

  //       <input
  //         type="password"
  //         name="password"
  //         placeholder="Password"
  //         onChange={handleChange}
  //       />

  //       <br />
  //       <br />

  //       <button type="submit">Register</button>
  //     </form>
  //   </div>
  // );

  return (
  <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 to-indigo-200 px-4">
    
    <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-8">

      <h1 className="text-4xl font-bold text-center text-blue-600 mb-2">
        Create Account
      </h1>

      <p className="text-center text-gray-500 mb-8">
        Register to continue
      </p>

      <form onSubmit={handleSubmit} className="space-y-5">

        <div>
          <label className="block text-gray-700 mb-2 font-medium">
            Name
          </label>

          <input
            type="text"
            name="name"
            placeholder="Enter your name"
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-gray-700 mb-2 font-medium">
            Email
          </label>

          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-gray-700 mb-2 font-medium">
            Password
          </label>

          <input
            type="password"
            name="password"
            placeholder="Enter password"
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold transition duration-300"
        >
          Register
        </button>
      </form>
    </div>
  </div>
);
};

export default Register;