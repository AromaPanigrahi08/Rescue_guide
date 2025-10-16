import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Emergency from "./pages/Emergency";
// import Hospitals from "./pages/Hospitals";
import AboutUs from "./pages/AboutUs";
// import Profile from "./pages/Profile";

function App() {
  return (
    <Router>
      <Navbar />
      <div className="main-content">
        <Routes>
          <Route path="/home" element={<Home />} />
          <Route path="/emergency" element={<Emergency />} />
          {/* <Route path="/hospitals" element={<Hospitals />} /> */}
          <Route path="/about" element={<AboutUs />} />
          {/* <Route path="/login" element={<Profile />} /> */}
        </Routes>
      </div>
      <Footer />
    </Router>
  );
}

export default App;
