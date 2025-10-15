import Navbar from "./Navbar";
import LoginForm from "./pages/LoginForm"; // 👈 add this
import "./index.css";
import Home from "./pages/Home";
import HelathTips from "./components/HelathTips";

function App() {
  return (
    <div className="bg-gradient-to-b from-white to-teal-50 min-h-screen">
      <HelathTips />
    </div>
  );
}

export default App;
