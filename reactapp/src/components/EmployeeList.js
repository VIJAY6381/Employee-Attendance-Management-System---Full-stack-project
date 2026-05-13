

import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useInRouterContext } from 'react-router-dom';
import * as api from '../utils/api';

export default function EmployeeList() {
    const [employees, setEmployees] = useState([]);
    const [department, setDepartment] = useState('');
    const [loading, setLoading] = useState(true);

    const inRouter = useInRouterContext();
    const navigate = inRouter ? useNavigate() : () => { };

    useEffect(() => {
        let isMounted = true;
        setLoading(true);
        api.getEmployees(department)
            .then((data) => {
                if (isMounted) {
                    setEmployees(data);
                    setLoading(false);
                }
            })
            .catch(() => {
                if (isMounted) {
                    setEmployees([]);
                    setLoading(false);
                }
            });
        return () => {
            isMounted = false;
        };
    }, [department]);

    return (
        <div className="ui-card employee-list-card p-4 ui-section">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h1 className="mb-2">Employees</h1>
                    <p className="text-muted mb-0">Manage and view employee information</p>
                </div>
                <div className="d-flex align-items-center gap-3">
                    <div>
                        <label className="form-label mb-1 small">Filter by Department</label>
                        <select
                            data-testid="department-filter"
                            className="form-select form-select-sm"
                            value={department}
                            onChange={(e) => setDepartment(e.target.value)}
                            style={{minWidth: '150px'}}
                        >
                            <option value="">All Departments</option>
                            <option value="Engineering">Engineering</option>
                            <option value="Sales">Sales</option>
                        </select>
                    </div>
                </div>
            </div>

            {loading ? (
                <div className="text-center py-5">
                    <div className="spinner-border text-primary" role="status">
                        <span className="visually-hidden">Loading...</span>
                    </div>
                    <p className="text-muted mt-2">Loading employees...</p>
                </div>
            ) : employees.length === 0 ? (
                <div className="text-center py-5">
                    <div className="text-muted">
                        <i className="fas fa-users fa-3x mb-3"></i>
                        <p>No employees found</p>
                    </div>
                </div>
            ) : (
                <div className="table-responsive">
                    <table className="table table-hover align-middle">
                        <thead>
                            <tr>
                                <th className="border-0 bg-light">Employee</th>
                                <th className="border-0 bg-light">Department</th>
                                <th className="border-0 bg-light">Position</th>
                                <th className="border-0 bg-light text-center">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {employees.map((emp) => (
                                <tr key={emp.employeeId}>
                                    <td>
                                        <div>
                                            <div className="fw-semibold">{emp.name}</div>
                                            <small className="text-muted">{emp.employeeId}</small>
                                        </div>
                                    </td>
                                    <td>
                                        <span className="badge bg-primary bg-opacity-10 text-primary px-3 py-2">
                                            {emp.department}
                                        </span>
                                    </td>
                                    <td className="text-muted">{emp.position}</td>
                                    <td className="text-center">
                                        {inRouter ? (
                                            <Link 
                                                className="btn btn-outline-primary btn-sm px-3" 
                                                to={`/employees/${emp.employeeId}`}
                                            >
                                                View Details
                                            </Link>
                                        ) : (
                                            <button className="btn btn-outline-primary btn-sm px-3">
                                                View Details
                                            </button>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}

// import React, { useEffect, useState } from 'react';
// import { Link, useNavigate, useInRouterContext } from 'react-router-dom';
// import * as api from '../utils/api';

// export default function EmployeeList() {
//     const [employees, setEmployees] = useState([]);
//     const [department, setDepartment] = useState('');
//     const [loading, setLoading] = useState(true);
//     const [deleting, setDeleting] = useState(null); 

//     const inRouter = useInRouterContext();
//     const navigate = inRouter ? useNavigate() : () => { };


//     useEffect(() => {
//         fetchEmployees();
//     }, [department]);

//     const fetchEmployees = () => {
//         setLoading(true);
//         api.getEmployees(department)
//             .then((data) => {
//                 setEmployees(data);
//                 setLoading(false);
//             })
//             .catch(() => {
//                 setEmployees([]);
//                 setLoading(false);
//             });
//     };

//     const handleDelete = async (employeeId) => {
//         if (!window.confirm('Are you sure you want to delete this employee?')) return;

//         setDeleting(employeeId);
//         try {
//             await api.deleteEmployee(employeeId);
//             setEmployees((prev) => prev.filter(emp => emp.employeeId !== employeeId));
//         } catch (error) {
//             alert('Failed to delete employee');
//         } finally {
//             setDeleting(null);
//         }
//     };

//     return (
//         <div className="ui-card employee-list-card p-4 ui-section">
//             <div className="d-flex justify-content-between align-items-center mb-4">
//                 <div>
//                     <h1 className="mb-2">Employees</h1>
//                     <p className="text-muted mb-0">Manage and view employee information</p>
//                 </div>
//                 <div className="d-flex align-items-center gap-3">
//                     <div>
//                         <label className="form-label mb-1 small">Filter by Department</label>
//                         <select
//                             data-testid="department-filter"
//                             className="form-select form-select-sm"
//                             value={department}
//                             onChange={(e) => setDepartment(e.target.value)}
//                             style={{ minWidth: '150px' }}
//                         >
//                             <option value="">All Departments</option>
//                             <option value="Engineering">Engineering</option>
//                             <option value="Sales">Sales</option>
//                         </select>
//                     </div>
//                 </div>
//             </div>

//             {loading ? (
//                 <div className="text-center py-5">
//                     <div className="spinner-border text-primary" role="status">
//                         <span className="visually-hidden">Loading...</span>
//                     </div>
//                     <p className="text-muted mt-2">Loading employees...</p>
//                 </div>
//             ) : employees.length === 0 ? (
//                 <div className="text-center py-5">
//                     <div className="text-muted">
//                         <i className="fas fa-users fa-3x mb-3"></i>
//                         <p>No employees found</p>
//                     </div>
//                 </div>
//             ) : (
//                 <div className="table-responsive">
//                     <table className="table table-hover align-middle">
//                         <thead>
//                             <tr>
//                                 <th className="border-0 bg-light">Employee</th>
//                                 <th className="border-0 bg-light">Department</th>
//                                 <th className="border-0 bg-light">Position</th>
//                                 <th className="border-0 bg-light text-center">Actions</th>
//                             </tr>
//                         </thead>
//                         <tbody>
//                             {employees.map((emp) => (
//                                 <tr key={emp.employeeId}>
//                                     <td>
//                                         <div>
//                                             <div className="fw-semibold">{emp.name}</div>
//                                             <small className="text-muted">{emp.employeeId}</small>
//                                         </div>
//                                     </td>
//                                     <td>
//                                         <span className="badge bg-primary bg-opacity-10 text-primary px-3 py-2">
//                                             {emp.department}
//                                         </span>
//                                     </td>
//                                     <td className="text-muted">{emp.position}</td>
//                                     <td className="text-center d-flex justify-content-center gap-2">
//                                         {inRouter ? (
//                                             <Link
//                                                 className="btn btn-outline-primary btn-sm px-3"
//                                                 to={`/employees/${emp.employeeId}`}
//                                             >
//                                                 View
//                                             </Link>
//                                         ) : (
//                                             <button className="btn btn-outline-primary btn-sm px-3">
//                                                 View
//                                             </button>
//                                         )}
//                                         <button
//                                             className="btn btn-outline-danger btn-sm px-3"
//                                             onClick={() => handleDelete(emp.employeeId)}
//                                             disabled={deleting === emp.employeeId}
//                                         >
//                                             {deleting === emp.employeeId ? "Deleting..." : "Delete"}
//                                         </button>
//                                     </td>
//                                 </tr>
//                             ))}
//                         </tbody>
//                     </table>
//                 </div>
//             )}
//         </div>
//     );
// }
