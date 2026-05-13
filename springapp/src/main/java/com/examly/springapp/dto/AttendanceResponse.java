package com.examly.springapp.dto;

import com.examly.springapp.model.Employee;

public class AttendanceResponse {
    private Employee employee;
    private String status;
    private double workHours;

    public AttendanceResponse() {
    }

    public AttendanceResponse(Employee employee, String status, double workHours) {
        this.employee = employee;
        this.status = status;
        this.workHours = workHours;
    }

    public Employee getEmployee() {
        return employee;
    }

    public void setEmployee(Employee employee) {
        this.employee = employee;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public double getWorkHours() {
        return workHours;
    }

    public void setWorkHours(double workHours) {
        this.workHours = workHours;
    }
}
