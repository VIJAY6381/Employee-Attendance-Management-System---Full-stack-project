import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import * as api from '../utils/api';

const EmployeeDetails = () => {
    const { id } = useParams();
    const [employee, setEmployee] = useState(null);
    const [attendanceData, setAttendanceData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        loadEmployeeDetails();
    }, [id]);

    const loadEmployeeDetails = async () => {
        try {
            setLoading(true);
            setError('');

            const employeeData = await api.getEmployeeById(id);
            setEmployee(employeeData);


            try {
                const attendanceResponse = await api.getAttendanceReport(id);
                setAttendanceData(attendanceResponse.data);
            } catch (attendanceError) {
                console.warn('Could not load attendance data:', attendanceError);
                setAttendanceData({ dailyRecords: [] });
            }

        } catch (error) {
            console.error('Error loading employee details:', error);
            setError('Employee not found');
            setEmployee(null);
        } finally {
            setLoading(false);
        }
    };

    const formatDate = (dateString) => {
        if (!dateString) return 'N/A';
        return new Date(dateString).toLocaleDateString();
    };

    if (loading) {
        return <div className="muted">Loading...</div>;
    }

    if (error || !employee) {
        return <div className="error-message">Employee not found</div>;
    }

    return (
        <div className="employee-details ui-card p-4 ui-section">
            <h2>Employee Details</h2>

            <div className="employee-info">
                <div className="info-row">
                    <span className="label">Employee ID:</span>
                    <span className="value">{employee.employeeId}</span>
                </div>

                <div className="info-row">
                    <span className="label">Name:</span>
                    <span className="value">{employee.name}</span>
                </div>

                <div className="info-row">
                    <span className="label">Email:</span>
                    <span className="value">{employee.email}</span>
                </div>

                <div className="info-row">
                    <span className="label">Department:</span>
                    <span className="value">{employee.department}</span>
                </div>

                <div className="info-row">
                    <span className="label">Position:</span>
                    <span className="value">{employee.position}</span>
                </div>

                <div className="info-row">
                    <span className="label">Joining Date:</span>
                    <span className="value">{formatDate(employee.joiningDate)}</span>
                </div>
            </div>


            {attendanceData && attendanceData.dailyRecords && attendanceData.dailyRecords.length > 0 && (
                <div className="attendance-history">
                    <h3>Recent Attendance</h3>
                    <table className="attendance-table">
                        <thead>
                            <tr>
                                <th>Date</th>
                                <th>Check In</th>
                                <th>Check Out</th>
                                <th>Status</th>
                                <th>Work Hours</th>
                            </tr>
                        </thead>
                        <tbody>
                            {attendanceData.dailyRecords.slice(0, 10).map((record, index) => (
                                <tr key={index}>
                                    <td>{record.date}</td>
                                    <td>{record.checkInTime || 'N/A'}</td>
                                    <td>{record.checkOutTime || 'N/A'}</td>
                                    <td>{record.status}</td>
                                    <td>{record.workHours ? record.workHours.toFixed(1) : '0.0'}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default EmployeeDetails;
