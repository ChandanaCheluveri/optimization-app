import { useContext } from "react";
import { ThemeContext } from "./context/ThemeContext";

import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Home from "./pages/Home";
import About from "./pages/About";
import Dashboard from "./pages/Dashboard";

function App() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <div
      className={`min-h-screen ${
        theme === "light"
          ? "bg-white text-black"
          : "bg-gray-900 text-white"
      }`}
    >
      <BrowserRouter>

        <nav className="p-4 bg-gray-800 text-white flex justify-between">
          <div className="space-x-4">
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/dashboard">Dashboard</Link>
          </div>

          <button
            onClick={toggleTheme}
            className="bg-yellow-500 px-3 py-1 rounded text-black"
          >
            {theme === "light" ? "Dark" : " Light"}
          </button>
        </nav>

        <div className="p-6">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/dashboard" element={<Dashboard />} />
          </Routes>
        </div>

      </BrowserRouter>
    </div>
  );
}

export default App;