import React, { useRef, useState, useEffect } from 'react';
import * as api from '../utils/api';

export default function EmployeeForm() {
    const [form, setForm] = useState({
        employeeId: '', name: '', email: '', department: '', position: '', joiningDate: ''
    });
    const [errors, setErrors] = useState({});
    const [message, setMessage] = useState('');
    const [isError, setIsError] = useState(false);
    const msgRef = useRef(null);

    const validate = () => {
        const e = {};
        if (!form.employeeId || !/^EMP\d{3}$/.test(form.employeeId)) e.employeeId = "Employee ID must follow format 'EMP' followed by 3 digits";
        if (!form.name) e.name = 'Name is required';
        if (!form.email || !/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'Must be a valid email';
        if (!form.department) e.department = 'Department is required';
        if (!form.position) e.position = 'Position is required';
        if (!form.joiningDate) e.joiningDate = 'Joining date is required';
        setErrors(e);
        return Object.keys(e).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('');
        setIsError(false);
        if (!validate()) return;
        const payload = { ...form };
        const res = await api.createEmployee(payload);
        if (res && res.error) {
            setMessage(res.error);
            setIsError(true);
        } else {
            setMessage('Employee created successfully');
            setIsError(false);
        }
        // Scroll message into view
        setTimeout(() => {
            if (msgRef.current) {
                msgRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }, 0);
    };

    return (
        <div className="ui-card form-card p-4 ui-section">
            <div className="text-center mb-4">
                <h3 className="mb-2">Add New Employee</h3>
                <p className="text-muted mb-0">Enter employee details to add them to the system</p>
            </div>

            {message && (
                <div ref={msgRef} className={`mt-1 mb-3 alert text-center ${isError ? 'alert-danger' : 'alert-success'}`} role="status" aria-live="polite" data-testid="form-message">
                    {message}
                </div>
            )}
            
            <form onSubmit={handleSubmit}>
                <div className="row g-3">
                    <div className="col-md-6">
                        <label className="form-label">Employee ID</label>
                        <input 
                            data-testid="employeeId-input" 
                            className="form-control" 
                            value={form.employeeId} 
                            onChange={(e) => setForm({ ...form, employeeId: e.target.value })}
                            placeholder="EMP001" 
                        />
                        {errors.employeeId && <div className="text-danger mt-1">{errors.employeeId}</div>}
                    </div>

                    <div className="col-md-6">
                        <label className="form-label">Full Name</label>
                        <input 
                            data-testid="name-input" 
                            className="form-control" 
                            value={form.name} 
                            onChange={(e) => setForm({ ...form, name: e.target.value })}
                            placeholder="Enter full name" 
                        />
                        {errors.name && <div className="text-danger mt-1">{errors.name}</div>}
                    </div>

                    <div className="col-12">
                        <label className="form-label">Email Address</label>
                        <input 
                            data-testid="email-input" 
                            className="form-control" 
                            type="email"
                            value={form.email} 
                            onChange={(e) => setForm({ ...form, email: e.target.value })}
                            placeholder="employee@company.com" 
                        />
                        {errors.email && <div className="text-danger mt-1">{errors.email}</div>}
                    </div>

                    <div className="col-md-6">
                        <label className="form-label">Department</label>
                        <input 
                            data-testid="department-input" 
                            className="form-control" 
                            value={form.department} 
                            onChange={(e) => setForm({ ...form, department: e.target.value })}
                            placeholder="e.g. Engineering, Sales, HR" 
                        />
                        {errors.department && <div className="text-danger mt-1">{errors.department}</div>}
                    </div>

                    <div className="col-md-6">
                        <label className="form-label">Position</label>
                        <input 
                            data-testid="position-input" 
                            className="form-control" 
                            value={form.position} 
                            onChange={(e) => setForm({ ...form, position: e.target.value })}
                            placeholder="e.g. Software Engineer, Manager" 
                        />
                        {errors.position && <div className="text-danger mt-1">{errors.position}</div>}
                    </div>

                    <div className="col-md-6">
                        <label className="form-label">Joining Date</label>
                        <input 
                            data-testid="joiningDate-input" 
                            type="date" 
                            className="form-control" 
                            value={form.joiningDate} 
                            onChange={(e) => setForm({ ...form, joiningDate: e.target.value })} 
                        />
                        {errors.joiningDate && <div className="text-danger mt-1">{errors.joiningDate}</div>}
                    </div>
                </div>

                <div className="d-flex justify-content-center mt-4">
                    <button data-testid="add-button" className="btn btn--primary btn--md" type="submit">
                        Add Employee
                    </button>
                </div>
            </form>

        </div>
    );
}
