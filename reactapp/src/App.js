
import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";

import AttendanceControl from "./components/AttendanceControl";
import AttendanceReport from "./components/AttendanceReport";
import EmployeeDetails from "./components/EmployeeDetails";
import EmployeeForm from "./components/EmployeeForm";
import EmployeeList from "./components/EmployeeList";

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(
    localStorage.getItem("isLoggedIn") === "true"
  );

  useEffect(() => {
    const handleStorageChange = () => {
      setIsLoggedIn(localStorage.getItem("isLoggedIn") === "true");
    };

    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    setIsLoggedIn(false);
    window.location.href = "/login";
  };

  return (
    <BrowserRouter>
      <div className="d-flex flex-column min-vh-100">

        <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm sticky-top">
          <div className="container">
            <Link
              className="navbar-brand fw-bold text-primary"
              to="/register"
              style={{ fontFamily: "'Righteous', sans-serif", fontSize: "1.8rem" }}
            >
              TrackMate
            </Link>

            <div className="collapse navbar-collapse" id="navbarNav">
              <ul className="navbar-nav me-auto">
                <li className="nav-item">
                  <Link className="nav-neonbtn" to="/attendance">Attendance</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-neonbtn" to="/report">Report</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-neonbtn" to="/employees">Employees</Link>
                </li>
              </ul>

              <div className="d-flex align-items-center gap-2">
                <Link className="comic-button" to="/employees/add">
                  + Add Employee
                </Link>

                {!isLoggedIn ? (
                  <>
                    <Link className="comic-button" to="/login">Login</Link>
                    <Link className="comic-button" to="/register">Register</Link>
                  </>
                ) : (
                  <button className="comic-button" onClick={handleLogout}>
                    Logout
                  </button>
                )}
              </div>
            </div>
          </div>
        </nav>


        <div className="container ui-container my-4 flex-grow-1">
          <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/login" element={<Login onLogin={() => setIsLoggedIn(true)} />} />
            <Route path="/register" element={<Register />} />
            <Route path="/employeelist" element={<EmployeeList />} />
            <Route path="/attendance" element={<AttendanceControl />} />
            <Route path="/report" element={<AttendanceReport />} />
            <Route path="/employees" element={<EmployeeList />} />
            <Route path="/employees/add" element={<EmployeeForm />} />
            <Route path="/employees/:id" element={<EmployeeDetails />} />
            <Route path="/dashboard" element={<Dashboard />} />
          </Routes>
        </div>

        <footer className="bg-dark text-light text-center py-3 mt-auto">
          <p className="mb-0">
            &copy; {new Date().getFullYear()} Attendance Management System
          </p>
        </footer>
      </div>
    </BrowserRouter>
  );
}

// import React, { useState, useEffect } from "react";
// import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

// import Login from "./pages/Login";
// import Register from "./pages/Register";
// import Dashboard from "./pages/Dashboard";

// import AttendanceControl from "./components/AttendanceControl";
// import AttendanceReport from "./components/AttendanceReport";
// import EmployeeDetails from "./components/EmployeeDetails";
// import EmployeeForm from "./components/EmployeeForm";
// import EmployeeList from "./components/EmployeeList";

// export default function App() {
//   const [isLoggedIn, setIsLoggedIn] = useState(
//     localStorage.getItem("isLoggedIn") === "true"
//   );

//   useEffect(() => {
//     const handleStorageChange = () => {
//       setIsLoggedIn(localStorage.getItem("isLoggedIn") === "true");
//     };

//     window.addEventListener("storage", handleStorageChange);
//     return () => window.removeEventListener("storage", handleStorageChange);
//   }, []);

//   const handleLogout = () => {
//     localStorage.removeItem("isLoggedIn");
//     setIsLoggedIn(false);
//     window.location.href = "/login";
//   };

//   return (
//     <BrowserRouter>
//       <div className="d-flex flex-column min-vh-100">
//         <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm sticky-top">
//           <div className="container">
//             <Link
//               className="navbar-brand fw-bold text-primary"
//               to="/register"
//               style={{ fontFamily: "'Righteous', sans-serif", fontSize: "1.8rem" }}
//             >
//               TrackMate
//             </Link>

//             <div className="collapse navbar-collapse" id="navbarNav">
//               <ul className="navbar-nav me-auto">
//                 {isLoggedIn && (
//                   <>
//                     <li className="nav-item">
//                       <Link className="nav-neonbtn" to="/attendance">
//                         Attendance
//                       </Link>
//                     </li>
//                     <li className="nav-item">
//                       <Link className="nav-neonbtn" to="/report">
//                         Report
//                       </Link>
//                     </li>
//                     <li className="nav-item">
//                       <Link className="nav-neonbtn" to="/employees">
//                         Employees
//                       </Link>
//                     </li>
//                   </>
//                 )}
//               </ul>

//               <div className="d-flex align-items-center gap-2">
//                 {isLoggedIn && (
//                   <Link className="comic-button" to="/employees/add">
//                     + Add Employee
//                   </Link>
//                 )}

//                 {!isLoggedIn ? (
//                   <>
//                     <Link className="comic-button" to="/login">Login</Link>
//                     <Link className="comic-button" to="/register">Register</Link>
//                   </>
//                 ) : (
//                   <button className="comic-button" onClick={handleLogout}>
//                     Logout
//                   </button>
//                 )}
//               </div>
//             </div>
//           </div>
//         </nav>

//         <div className="container ui-container my-4 flex-grow-1">
//           <Routes>
//             <Route path="/" element={<Login />} />
//             <Route path="/login" element={<Login onLogin={() => setIsLoggedIn(true)} />} />
//             <Route path="/register" element={<Register />} />
//             <Route path="/employeelist" element={<EmployeeList />} />
//             <Route path="/attendance" element={<AttendanceControl />} />
//             <Route path="/report" element={<AttendanceReport />} />
//             <Route path="/employees" element={<EmployeeList />} />
//             <Route path="/employees/add" element={<EmployeeForm />} />
//             <Route path="/employees/:id" element={<EmployeeDetails />} />
//             <Route path="/dashboard" element={<Dashboard />} />
//           </Routes>
//         </div>

//         <footer className="bg-dark text-light text-center py-3 mt-auto">
//           <p className="mb-0">
//             &copy; {new Date().getFullYear()} Attendance Management System
//           </p>
//         </footer>
//       </div>
//     </BrowserRouter>
//   );
// }

