import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const user = localStorage.getItem("user"); // check if user is logged in
    if (!user) {
      navigate("/login"); // redirect to login if not
    }
  }, [navigate]);

  return (
    <div>
      <h1 className="text-3xl font-bold text-center my-4 text-blue-700">
        Welcome to Healthify
      </h1>
      <p className="text-center text-gray-600 mt-2">
        You are successfully logged in.
      </p>
    </div>
  );
};

export default Home;
