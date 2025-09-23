import { useEffect, useState } from "react";
import axios from "axios";

// Import doctor images from assets
import doctor1 from '../assets/doctor1.png';
import doctor2 from '../assets/doctor2.jpeg';
import doctor3 from '../assets/doctor3.jpg';
import doctor4 from '../assets/doctor4.jpg';
import doctor5 from '../assets/doctor5.jpg';
import doctor6 from '../assets/doctor6.jpg';
import doctor7 from '../assets/doctor7.jpg';
import doctor8 from '../assets/doctor8.jpg';
import doctor9 from '../assets/doctor9.jpg';

export default function DoctorsList() {
  const [doctors, setDoctors] = useState([]);

  // Map doctor IDs to images
  const doctorImages = {
    1: doctor1,
    2: doctor2,
    3: doctor3,
    4: doctor4,
    5: doctor5,
    6: doctor6,
    7: doctor7,
    8: doctor8,
    9: doctor9,

  };

  useEffect(() => {
  axios.get(`${import.meta.env.VITE_API_URL}/doctors`)
    .then(res => setDoctors(res.data))
    .catch(err => console.error(err));
}, []);


  return (
    <div className="p-6">
      {/* Heading */}
      <h1 className="text-3xl font-bold text-center text-blue-700 mb-6">
        Meet Our Amazing Doctors
      </h1>
      <p className="text-center text-blue-500 mb-8">
        Professional care you can trust, right at your fingertips!
      </p>

      {/* Doctors Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {doctors.map((doc) => (
          <div
            key={doc.id}
            className="bg-white rounded-xl shadow-md hover:shadow-xl transition p-4 flex flex-col items-center"
          >
            {/* Doctor Image */}
            <img
              src={doctorImages[doc.id] || "https://via.placeholder.com/100"}
              alt={doc.name}
              className="w-24 h-24 rounded-full object-cover mb-4 border-2 border-blue-200"
            />

            {/* Doctor Info */}
            <h2 className="text-xl font-semibold text-blue-700 mb-1">{doc.name}</h2>
            <p className="text-blue-500 mb-2">{doc.specialty}</p>
            <p className="text-gray-600 text-sm mb-1">Experience: {doc.experience} years</p>
            <p className="text-gray-600 text-sm">Contact: {doc.contact}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
