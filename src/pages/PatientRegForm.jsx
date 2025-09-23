import { useState } from "react";
import axios from "axios";

export default function PatientRegForm() {
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    gender: "",
    phone: "",
    email: "",
    address: "",
    visit_reason: "",
    appointment_date: "", // new date field
    appointment_time: ""  // new time field
  });

  const handleChange = e => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
    e.preventDefault();

    // Optional: combine date & time into a single datetime if your backend expects it
    // const datetime = `${formData.appointment_date}T${formData.appointment_time}`;

    axios.post(`${import.meta.env.VITE_API_URL}/patients`, formData)
      .then(res => {
        alert("Patient registered!");
        setFormData({
          name: "",
          age: "",
          gender: "",
          phone: "",
          email: "",
          address: "",
          visit_reason: "",
          appointment_date: "",
          appointment_time: ""
        });
      })
      .catch(err => alert("Error: " + err.response.data.error));
  };

  return (
    <form 
      onSubmit={handleSubmit} 
      className="max-w-md mt-5 mx-auto p-6 border rounded-lg shadow-lg bg-cream-50"
    >
      <h2 className="text-2xl font-bold mb-4 text-blue-700">Patient Registration</h2>

      <input 
        name="name" 
        value={formData.name} 
        onChange={handleChange} 
        placeholder="Name" 
        className="block w-full mb-3 p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
      <input 
        name="age" 
        value={formData.age} 
        onChange={handleChange} 
        placeholder="Age" 
        type="number"
        className="block w-full mb-3 p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
      <input 
        name="gender" 
        value={formData.gender} 
        onChange={handleChange} 
        placeholder="Gender" 
        className="block w-full mb-3 p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
      <input 
        name="phone" 
        value={formData.phone} 
        onChange={handleChange} 
        placeholder="Phone" 
        className="block w-full mb-3 p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
      <input 
        name="email" 
        value={formData.email} 
        onChange={handleChange} 
        placeholder="Email" 
        type="email"
        className="block w-full mb-3 p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
      <textarea 
        name="address" 
        value={formData.address} 
        onChange={handleChange} 
        placeholder="Address" 
        className="block w-full mb-3 p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
      <textarea 
        name="visit_reason" 
        value={formData.visit_reason} 
        onChange={handleChange} 
        placeholder="Reason for Visit / Health Issue" 
        className="block w-full mb-3 p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
      />

      {/* New Appointment Date & Time */}
      <div className="flex gap-3 mb-3">
        <input 
          type="date" 
          name="appointment_date"
          value={formData.appointment_date}
          onChange={handleChange}
          className="block w-1/2 p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <input 
          type="time" 
          name="appointment_time"
          value={formData.appointment_time}
          onChange={handleChange}
          className="block w-1/2 p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

      <button 
        type="submit" 
        className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded shadow-md transition-all"
      >
        Book Appointment
      </button>
    </form>
  );
}
