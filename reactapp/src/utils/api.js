// import axios from 'axios';

// export const getEmployeeById = (id) =>
//     axios.get(`/api/employees/${id}`).then((res) => res.data);

// export const getAttendanceReport = (id) =>
//     axios.get(`/api/attendance/${id}`).then((res) => res.data);
// export const createEmployee = async (employeeData) => {
//     try {
//         const response = await axios.post('/api/employees', employeeData);
//         return { data: response.data };
//     } catch (error) {
//         if (error.response && error.response.data && error.response.data.error) {
//             return { error: error.response.data.error };
//         }
//         return { error: 'Something went wrong' };
//     }
// };
// // Get Employees list
// export const getEmployees = async () => {
//     try {
//         const response = await axios.get('/api/employees');
//         return response.data; // expecting an array of employees
//     } catch (error) {
//         return [];
//     }
// };
// export const checkIn = async (employeeId) => {
//     try {
//         const response = await axios.post(`/api/attendance/checkin/${employeeId}`);
//         return response.data;
//     } catch (error) {
//         throw error;
//     }
// };

// // Check-out attendance
// export const checkOut = async (employeeId) => {
//     try {
//         const response = await axios.post(`/api/attendance/checkout/${employeeId}`);
//         return response.data;
//     } catch (error) {
//         throw error;
//     }
// };
// export const markAttendance = async ({ employeeId, dateTime, type }) => {
//     try {
//         const response = await axios.post('/api/attendance', {
//             employeeId,
//             dateTime,
//             type,
//         });
//         return { data: response.data };
//     } catch (error) {
//         if (error.response && error.response.data && error.response.data.error) {
//             return { error: error.response.data.error };
//         }
//         return { error: 'Something went wrong' };
//     }
// };
// export default{
//     getAttendanceReport,
//     getEmployeeById,
//     getEmployees,
//     markAttendance,
//     checkIn,
//     checkOut,
//     createEmployee
// }
// import axios from "axios";

// const API_BASE = "https://8080-afecddcaedbaaafbbeffacbabff.premiumproject.examly.io"; 

// // Employees
// export const getEmployees = () => axios.get(`${API_BASE}/employees`);
// export const getEmployeeById = (id) => axios.get(`${API_BASE}/employees/${id}`);
// export const createEmployee = (employee) => axios.post(`${API_BASE}/employees`, employee);

// // Attendance
// export const getAttendanceReport = () => axios.get(`${API_BASE}/attendance/report`);
// export const markAttendance = (attendance) => axios.post(`${API_BASE}/attendance`, attendance);

// // Original functions
// export const checkIn = (employeeId, dateTime) =>
//     axios.post(`${API_BASE}/attendance/checkin`, {
//         employeeId,
//         dateTime,
//     });

// export const checkOut = (employeeId, dateTime) =>
//     axios.post(`${API_BASE}/attendance/checkout`, {
//         employeeId,
//         dateTime,
//     });

// // Aliases for test compatibility
// export const checkInAttendance = checkIn;
// export const checkOutAttendance = checkOut;

// // Default export (so tests can do api.methodName)
// export default {
//     getEmployees,
//     getEmployeeById,
//     createEmployee,
//     getAttendanceReport,
//     markAttendance,
//     checkIn,
//     checkOut,
//     checkInAttendance,
//     checkOutAttendance,
// };
import axios from "axios";

// Compute a sensible default base URL:
// - Use REACT_APP_API_BASE if provided
// - Else, if running in browser on :8081, point to :8080/api
// - Else, fall back to relative '/api' (can be proxied by CRA or a reverse proxy)
function resolveApiBase() {
    if (process.env.REACT_APP_API_BASE) return process.env.REACT_APP_API_BASE;
    if (typeof window === "undefined" || !window.location) return "/api";
    const { protocol, hostname } = window.location;
    // Handle Examly-style subdomain ports: 8081-xxxx.domain -> 8080-xxxx.domain
    if (hostname.startsWith("8081-")) {
        return `${protocol}//${hostname.replace("8081-", "8080-")}/api`;
    }
    // Handle typical localhost dev ports
    if (hostname === "localhost" || hostname === "127.0.0.1") {
        return `${protocol}//${hostname}:8080/api`;
    }
    // Handle explicit port 8081 in origin
    const origin = window.location.origin.replace(":8081", ":8080");
    return `${origin}/api`;
}

const DEFAULT_BASE = resolveApiBase();
const API_BASE = process.env.REACT_APP_API_BASE || DEFAULT_BASE;

// Helpers to normalize success/error into a stable shape used by components/tests
const ok = (data) => ({ data });
const fail = (error) => ({ error });

// Employees
export const getEmployees = (department) =>
    axios
        .get(`${API_BASE}/employees`, { params: department ? { department } : {} })
        .then((res) => res.data)
        .catch(() => []);

export const getEmployeeById = (id) =>
    axios.get(`${API_BASE}/employees/${id}`).then((res) => res.data);

export const createEmployee = async (employee) => {
    try {
        const res = await axios.post(`${API_BASE}/employees`, employee);
        return ok(res.data);
    } catch (err) {
        const message = err?.response?.data?.message || "Something went wrong";
        return fail(message);
    }
};

// Attendance
export const getAttendanceReport = async (employeeId) => {
    try {
        const now = new Date();
        const year = now.getFullYear();
        const month = now.getMonth() + 1; // 1-based for backend
        const res = await axios.get(`${API_BASE}/attendance/report`, {
            params: { employeeId, year, month },
        });
        return ok(res.data);
    } catch (err) {
        const message = err?.response?.data?.message || "Failed to fetch attendance report";
        return fail(message);
    }
};

// Check-in / Check-out
export const checkInAttendance = async (payload /* { employeeId, checkInTime } */) => {
    try {
        const res = await axios.post(`${API_BASE}/attendance/check-in`, payload);
        return ok(res.data);
    } catch (err) {
        const message = err?.response?.data?.message || "Check-in failed";
        return fail(message);
    }
};

export const checkOutAttendance = async (payload /* { employeeId, checkOutTime } */) => {
    try {
        const res = await axios.put(`${API_BASE}/attendance/check-out`, payload);
        return ok(res.data);
    } catch (err) {
        const message = err?.response?.data?.message || "Check-out failed";
        return fail(message);
    }
};

// Backward compatible named exports (not used by components/tests but kept if referenced elsewhere)
export const checkIn = (employeeId, dateTime) =>
    checkInAttendance({ employeeId, checkInTime: dateTime });
export const checkOut = (employeeId, dateTime) =>
    checkOutAttendance({ employeeId, checkOutTime: dateTime });

// Default export
export default {
    getEmployees,
    getEmployeeById,
    createEmployee,
    getAttendanceReport,
    checkInAttendance,
    checkOutAttendance,
    checkIn,
    checkOut,
};

