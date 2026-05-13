
package com.examly.springapp.controller;

import com.examly.springapp.model.Attendance;
import com.examly.springapp.model.Employee;
import com.examly.springapp.service.AttendanceService;
import com.examly.springapp.service.EmployeeService;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDateTime;
import java.util.*;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/attendance")
@CrossOrigin(origins = "https://8081-cdebddaedbaaafbbeffacbabff.premiumproject.examly.io")
public class AttendanceController {

    private final AttendanceService attendanceService;
    private final EmployeeService employeeService;

    public AttendanceController(AttendanceService attendanceService, EmployeeService employeeService) {
        this.attendanceService = attendanceService;
        this.employeeService = employeeService;
    }

    @PostMapping("/check-in")
    @ResponseStatus(HttpStatus.CREATED)
    public Object checkIn(@RequestBody Map<String, String> req) {
        Attendance a = attendanceService.checkIn(req.get("employeeId"),
                LocalDateTime.parse(req.get("checkInTime")));
        return attendanceToMap(a);
    }

    @PutMapping("/check-out")
    public Object checkOut(@RequestBody Map<String, String> req) {
    Attendance a = attendanceService.checkOut(req.get("employeeId"),
    LocalDateTime.parse(req.get("checkOutTime")));
    return attendanceToMap(a);
    }
    
    @GetMapping
    public List<Attendance> getAll() {
        return attendanceService.getAll();
    }

    @GetMapping("/{id}")
    public Attendance getById(@PathVariable Long id) {
        return attendanceService.getById(id);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        attendanceService.delete(id);
    }

    @GetMapping("/report")
    public Map<String, Object> report(@RequestParam String employeeId,
            @RequestParam int year,
            @RequestParam int month) {
        Employee emp = employeeService.getById(employeeId);
        List<Attendance> records = attendanceService.getMonthlyRecords(employeeId, year, month);
        int totalWorkDays = records.size();
        int presentDays = (int) records.stream().filter(r -> "Present".equalsIgnoreCase(r.getStatus())).count();
        int halfDays = (int) records.stream().filter(r -> "Half-day".equalsIgnoreCase(r.getStatus())).count();
        double totalWorkHours = records.stream().mapToDouble(Attendance::getWorkHours).sum();

        List<Map<String, Object>> dailyRecords = records.stream().map(r -> {
            Map<String, Object> m = new HashMap<>();
            m.put("date", r.getDate());
            m.put("checkInTime", r.getCheckInTime());
            m.put("checkOutTime", r.getCheckOutTime());
            m.put("status", r.getStatus());
            m.put("workHours", r.getWorkHours());
            return m;
        }).collect(Collectors.toList());

        Map<String, Object> resp = new HashMap<>();
        resp.put("employeeId", emp.getEmployeeId());
        resp.put("employeeName", emp.getName());
        resp.put("year", year);
        resp.put("month", month);
        resp.put("totalWorkDays", totalWorkDays);
        resp.put("presentDays", presentDays);
        resp.put("halfDays", halfDays);
        resp.put("totalWorkHours", totalWorkHours);
        resp.put("dailyRecords", dailyRecords);
        return resp;
    }

    private Map<String, Object> attendanceToMap(Attendance a) {
        Map<String, Object> m = new HashMap<>();
        Map<String, Object> emp = new HashMap<>();
        emp.put("employeeId", a.getEmployee().getEmployeeId());
        emp.put("name", a.getEmployee().getName());
        m.put("employee", emp);
        m.put("date", a.getDate());
        m.put("checkInTime", a.getCheckInTime());
        m.put("checkOutTime", a.getCheckOutTime());
        m.put("status", a.getStatus());
        m.put("workHours", a.getWorkHours());
        return m;
    }
}
