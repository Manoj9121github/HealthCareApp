export const API_BASE = import.meta.env.VITE_API_BASE;  // ✅ use env variable

// Doctors
export const getDoctors = async () => {
  const res = await fetch(`${API_BASE}/doctors`);
  return res.json();
};

// Patients
export const registerPatient = async (patientData) => {
  const res = await fetch(`${API_BASE}/patients`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(patientData)
  });
  return res.json();
};

// Users
export const registerUser = async (userData) => {
  const res = await fetch(`${API_BASE}/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(userData)
  });
  return res.json();
};

export const loginUser = async (userData) => {
  const res = await fetch(`${API_BASE}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(userData)
  });
  return res.json();
};
