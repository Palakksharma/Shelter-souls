
// // import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// // import Navbar from './components/Navbar';
// // import Home from './pages/Home';
// // import About from './pages/About';
// // import AdminDashboard from "./pages/AdminDashboard";
// // import AdminShelters from "./pages/AdminShelters";
// // import AdminApprovals from "./pages/AdminApprovals";
// // import AdminAnalytics from "./pages/AdminAnalytics";
// // import Login from "./pages/Login";
// // import Enroll from "./pages/enroll";


// // import ShelterFinder from './pages/ShelterFinder';

// // function App() {
// //   return (
// //     <Router>
// //       <Navbar />
// //       <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 pt-8">
// //         <Routes>
// //           <Route path="/" element={<Home />} />
// //           <Route path="/shelter-finder" element={<ShelterFinder />} />
// //           <Route path="/admin" element={<AdminDashboard />} />

// //           <Route path="/about" element={<About />} /> 
// //         <Route path="/login" element={<Login />} />
// //           <Route path="/admin/shelters" element={<AdminShelters />} />
// //   <Route path="/admin/approvals" element={<AdminApprovals />} />
// //   <Route path="/admin/analytics" element={<AdminAnalytics />} />
// //   <Route path="/enroll" element={<Enroll />} />

// //         </Routes>
// //       </div>
// //     </Router>
// //   );
// // }

// // export default App;
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import RecommendedShelters from "./pages/RecommendedShelters";
// import Navbar from './components/Navbar';
// import Home from './pages/Home';
// import About from './pages/About';
// import AdminDashboard from "./pages/AdminDashboard";
// import AdminRoute from "./components/AdminRoute";

// import AdminShelters from "./pages/AdminShelters";
// import AdminApprovals from "./pages/AdminApprovals";
// import AdminAnalytics from "./pages/AdminAnalytics";
// import Login from "./pages/Login";
// import Enroll from "./pages/enroll";
// import ShelterFinder from './pages/ShelterFinder';
// import Contact from './pages/Contact';  // Import your Contact page component


// function App() {
//   return (
//     <Router>
//       <Navbar />
//       <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 pt-8">
//         <Routes>
//           <Route path="/" element={<Home />} />
//              <Route path="/recommended-shelters" element={<RecommendedShelters />} />
//           <Route path="/shelter-finder" element={<ShelterFinder />} />
//           <Route path="/admin" element={<AdminDashboard />} />
//           <Route path="/about" element={<About />} /> 
//           <Route path="/login" element={<Login />} />
//           <Route path="/admin/shelters" element={<AdminShelters />} />
//           <Route path="/admin/approvals" element={<AdminApprovals />} />
//           <Route path="/admin/analytics" element={<AdminAnalytics />} />
//           <Route path="/enroll" element={<Enroll />} />
//           <Route path="/contact" element={<Contact />} />  {/* Route for Contact page */}
       

//         </Routes>
//       </div>
//     </Router>
//   );
// }

// export default App;
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import AdminRoute from "./components/AdminRoute";

import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";

import ShelterFinder from "./pages/ShelterFinder";
import Enroll from "./pages/Enroll";
import RecommendedShelters from "./pages/RecommendedShelters";

import Login from "./pages/Login";

import AdminDashboard from "./pages/AdminDashboard";
import AdminShelters from "./pages/AdminShelters";
import AdminApprovals from "./pages/AdminApprovals";
import AdminAnalytics from "./pages/AdminAnalytics";

function App() {
  return (
    <Router>
      <Navbar />
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 pt-8">
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />

          <Route path="/shelter-finder" element={<ShelterFinder />} />
          <Route path="/enroll" element={<Enroll />} />
          <Route
            path="/recommended-shelters"
            element={<RecommendedShelters />}
          />

          {/* Auth route */}
          <Route path="/login" element={<Login />} />

          {/* Admin protected routes */}
          <Route
            path="/admin"
            element={
              <AdminRoute>
                <AdminDashboard />
              </AdminRoute>
            }
          />
          <Route
            path="/admin/shelters"
            element={
              <AdminRoute>
                <AdminShelters />
              </AdminRoute>
            }
          />
          <Route
            path="/admin/approvals"
            element={
              <AdminRoute>
                <AdminApprovals />
              </AdminRoute>
            }
          />
          <Route
            path="/admin/analytics"
            element={
              <AdminRoute>
                <AdminAnalytics />
              </AdminRoute>
            }
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
