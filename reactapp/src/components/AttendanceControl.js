import React, { useEffect, useState } from 'react';
import * as api from '../utils/api';
export default function AttendanceControl() {
      const [employees, setEmployees] = useState([]);
      const [selected, setSelected] = useState('');
      const [message, setMessage] = useState('');
      const [now, setNow] = useState(new Date());

      useEffect(() => {
            api.getEmployees().then(setEmployees).catch(() => setEmployees([]));
            const t = setInterval(() => setNow(new Date()), 1000);
            return () => clearInterval(t);
      }, []);

      const handleCheckIn = async () => {
            setMessage('');
            const payload = { employeeId: selected || (employees[0] && employees[0].employeeId), checkInTime: now.toISOString().split('.')[0] };
            try {
                  const res = await api.checkInAttendance(payload);
                  const status = res && res.data && res.data.status ? res.data.status : 'Present';
                  setMessage(`Check -in successful(${status})`);
            } catch (err) {
                  setMessage('Check-in failed');
            }
      };

      const handleCheckOut = async () => {
            setMessage('');
            const payload = { employeeId: selected || (employees[0] && employees[0].employeeId), checkOutTime: now.toISOString().split('.')[0] };
            const res = await api.checkOutAttendance(payload);
            if (res && res.data && res.data.status) {
                  setMessage(`Check - out successful(${res.data.status})`);
            } else if (res && res.error) {
                  setMessage(res.error);
            } else {
                  setMessage('Check-out failed');
            }
      };
      return (
            <div className="ui-card p-4 ui-section" style={{maxWidth: '500px', margin: '0 auto'}}>
                  <div className="text-center mb-4">
                        <h3 className="mb-2">Attendance Control</h3>
                        <p className="text-muted mb-0">Track employee check-in and check-out times</p>
                  </div>

                  <div className="mb-4">
                        <label className="form-label">Select Employee</label>
                        <select
                              data-testid="employee-select"
                              className="form-select"
                              value={selected}
                              onChange={(e) => setSelected(e.target.value)}
                        >
                              <option value="">-- Choose Employee --</option>
                              {employees.map(emp => (
                                    <option key={emp.employeeId} value={emp.employeeId}>
                                          {emp.name} ({emp.employeeId})
                                    </option>
                              ))}
                        </select>
                  </div>

                  <div className="mb-4 text-center">
                        <label className="form-label d-block">Date & Time</label>
                        <div className="bg-light p-3 rounded border">
                              <strong className="text-primary">{now.toLocaleString()}</strong>
                        </div>
                  </div>

                  <div className="d-grid gap-2 d-md-flex justify-content-md-center mb-3">
                        <button 
                              data-testid="check-in-btn" 
                              className="btn btn-success btn-elevated px-4" 
                              onClick={handleCheckIn}
                        >
                              Check In
                        </button>
                        <button 
                              data-testid="check-out-btn" 
                              className="btn btn-danger btn-elevated px-4" 
                              onClick={handleCheckOut}
                        >
                              Check Out
                        </button>
                  </div>

                  {message && (
                        <div data-testid="attendance-message" className="alert alert-info text-center mt-3" role="status" aria-live="polite">
                              {message}
                        </div>
                  )}
            </div>
      );

}
