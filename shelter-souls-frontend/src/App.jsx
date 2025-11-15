
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import About from './pages/About';
import AdminDashboard from "./pages/AdminDashboard";
import AdminShelters from "./pages/AdminShelters";
import AdminApprovals from "./pages/AdminApprovals";
import AdminAnalytics from "./pages/AdminAnalytics";
import Login from "./pages/Login";
import Enroll from './pages/Enroll';


import ShelterFinder from './pages/ShelterFinder';

function App() {
  return (
    <Router>
      <Navbar />
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 pt-8">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shelter-finder" element={<ShelterFinder />} />
          <Route path="/admin" element={<AdminDashboard />} />

          <Route path="/about" element={<About />} /> 
        <Route path="/login" element={<Login />} />
          <Route path="/admin/shelters" element={<AdminShelters />} />
  <Route path="/admin/approvals" element={<AdminApprovals />} />
  <Route path="/admin/analytics" element={<AdminAnalytics />} />
  <Route path="/enroll" element={<Enroll />} />

        </Routes>
      </div>
    </Router>
  );
}

export default App;
