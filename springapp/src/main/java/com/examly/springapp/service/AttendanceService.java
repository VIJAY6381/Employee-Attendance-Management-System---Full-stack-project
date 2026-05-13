package com.examly.springapp.service;

import com.examly.springapp.model.Attendance;
import com.examly.springapp.model.Employee;
import com.examly.springapp.repository.AttendanceRepository;
import com.examly.springapp.repository.EmployeeRepository;
import org.springframework.stereotype.Service;
import java.time.Duration;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@Service
public class AttendanceService {

    private final AttendanceRepository attendanceRepo;
    private final EmployeeRepository employeeRepo;

    public AttendanceService(AttendanceRepository attendanceRepo, EmployeeRepository employeeRepo) {
        this.attendanceRepo = attendanceRepo;
        this.employeeRepo = employeeRepo;
    }

    public Attendance checkIn(String employeeId, LocalDateTime checkInTime) {
        Employee emp = employeeRepo.findById(employeeId)
                .orElseThrow(() -> new IllegalArgumentException("Employee not found"));
        LocalDate date = checkInTime.toLocalDate();
        Attendance attendance = attendanceRepo.findByEmployeeAndDate(emp, date).orElseGet(() -> {
            Attendance a = new Attendance();
            a.setEmployee(emp);
            a.setDate(date);
            a.setStatus("Present");
            a.setWorkHours(0.0);
            return a;
        });
        if (attendance.getCheckInTime() != null) {
            throw new IllegalArgumentException("Already checked in today");
        }
        attendance.setCheckInTime(checkInTime);
        return attendanceRepo.save(attendance);
    }

    public Attendance checkOut(String employeeId, LocalDateTime checkOutTime) {
        Employee emp = employeeRepo.findById(employeeId)
                .orElseThrow(() -> new IllegalArgumentException("Employee not found"));
        LocalDate date = checkOutTime.toLocalDate();
        Attendance attendance = attendanceRepo.findByEmployeeAndDate(emp, date)
                .orElseThrow(() -> new IllegalArgumentException("Must check in before check out"));
        if (attendance.getCheckOutTime() != null) {
            throw new IllegalArgumentException("Already checked out today");
        }
        attendance.setCheckOutTime(checkOutTime);
        if (attendance.getCheckInTime() != null) {
            Duration d = Duration.between(attendance.getCheckInTime(), checkOutTime);
            attendance.setWorkHours(d.toMinutes() / 60.0);
        }
        return attendanceRepo.save(attendance);
    }

    public List<Attendance> getAll() {
        return attendanceRepo.findAll();
    }

    public Attendance getById(Long id) {
        return attendanceRepo.findById(id).orElseThrow(() -> new IllegalArgumentException("Attendance not found"));
    }

    public void delete(Long id) {
        attendanceRepo.deleteById(id);
    }

    public List<Attendance> getMonthlyRecords(String employeeId, int year, int month) {
        Employee emp = employeeRepo.findById(employeeId)
                .orElseThrow(() -> new IllegalArgumentException("Employee not found"));
        LocalDate start = LocalDate.of(year, month, 1);
        LocalDate end = start.withDayOfMonth(start.lengthOfMonth());
        return attendanceRepo.findByEmployeeAndDateBetween(emp, start, end);
    }
}
