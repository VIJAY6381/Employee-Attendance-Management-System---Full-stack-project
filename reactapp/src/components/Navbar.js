// // import React from "react";
// // import { Link } from "react-router-dom";
// // import "bootstrap/dist/css/bootstrap.min.css";

// // export default function Navbar() {
// //     return (
// //         <nav className="navbar navbar-expand-lg navbar-dark bg-danger shadow-sm">
// //             <div className="container">
// //                 <Link className="navbar-brand fw-bold" to="/">Attendance System</Link>
// //                 <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
// //                     <span className="navbar-toggler-icon"></span>
// //                 </button>
// //                 <div className="collapse navbar-collapse" id="navbarNav">
// //                     <ul className="navbar-nav ms-auto">
// //                         <li className="nav-item">
// //                             <Link className="nav-link" to="/login">Login</Link>
// //                         </li>
// //                         <li className="nav-item">
// //                             <Link className="nav-link" to="/register">Register</Link>
// //                         </li>
// //                         <li className="nav-item">
// //                             <Link className="nav-link" to="/dashboard">Dashboard</Link>
// //                         </li>
// //                     </ul>
// //                 </div>
// //             </div>
// //         </nav>
// //     );
// // }

// import React, { useState, useEffect } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import "bootstrap/dist/css/bootstrap.min.css";

// export default function Navbar() {
//     const [isLoggedIn, setIsLoggedIn] = useState(false);
//     const navigate = useNavigate();

//     useEffect(() => {
//         const token = localStorage.getItem("authToken");
//         if (token) {
//             setIsLoggedIn(true);
//         }
//     }, []);

//     const handleLogout = () => {
//         localStorage.removeItem("authToken");
//         setIsLoggedIn(false);
//         navigate("/login");
//     };

//     return (
//         <nav className="navbar navbar-expand-lg navbar-dark bg-danger shadow-sm">
//             <div className="container">
//                 <Link className="navbar-brand fw-bold" to="/">Attendance System</Link>
//                 <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
//                     <span className="navbar-toggler-icon"></span>
//                 </button>
//                 <div className="collapse navbar-collapse" id="navbarNav">
//                     <ul className="navbar-nav ms-auto">
//                         {!isLoggedIn ? (
//                             <>
//                                 <li className="nav-item">
//                                     <Link className="nav-link" to="/login">Login</Link>
//                                 </li>
//                                 <li className="nav-item">
//                                     <Link className="nav-link" to="/register">Register</Link>
//                                 </li>
//                             </>
//                         ) : (
//                             <li className="nav-item">
//                                 <button
//                                     className="btn btn-outline-light nav-link"
//                                     onClick={handleLogout}
//                                     style={{ border: "none", background: "transparent" }}
//                                 >
//                                     Logout
//                                 </button>
//                             </li>
//                         )}
//                         <li className="nav-item">
//                             <Link className="nav-link" to="/dashboard">Dashboard</Link>
//                         </li>
//                     </ul>
//                 </div>
//             </div>
//         </nav>
//     );
// }

import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

export default function Navbar() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const token = localStorage.getItem("authToken");
        if (token) {
            setIsLoggedIn(true);
        }
    }, []);

    const handleLogout = () => {
        localStorage.removeItem("authToken");
        setIsLoggedIn(false);
        navigate("/login");
    };

    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-danger shadow-sm">
            <div className="container">
                <Link className="navbar-brand fw-bold" to="/">TrackMate</Link>
                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarNav"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav ms-auto">

                        {!isLoggedIn ? (
                            <>
                                <li className="nav-item">
                                    <Link className="nav-link" to="/login">Login</Link>
                                </li>
                                <li className="nav-item">
                                    <Link className="nav-link" to="/register">Register</Link>
                                </li>
                            </>
                        ) :
                            (
                                <>

                                    <li className="nav-item">
                                        <Link className="nav-link" to="/attendance">Attendance</Link>
                                    </li>
                                    <li className="nav-item">
                                        <Link className="nav-link" to="/report">Report</Link>
                                    </li>
                                    <li className="nav-item">
                                        <Link className="nav-link" to="/employees">Employees</Link>
                                    </li>
                                    <li className="nav-item">
                                        <Link className="nav-link" to="/add-employee">+ Add Employee</Link>
                                    </li>
                                    <li className="nav-item">
                                        <button
                                            className="btn btn-outline-light nav-link"
                                            onClick={handleLogout}
                                            style={{ border: "none", background: "transparent" }}
                                        >
                                            Logout
                                        </button>
                                    </li>
                                </>
                            )}

                    </ul>
                </div>
            </div>
        </nav>
    );
}


