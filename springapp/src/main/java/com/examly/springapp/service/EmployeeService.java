package com.examly.springapp.service;

import com.examly.springapp.exception.ResourceNotFoundException;
import com.examly.springapp.model.Employee;
import com.examly.springapp.repository.EmployeeRepository;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.stereotype.Service;
import java.util.List;
 
@Service
public class EmployeeService {

    private final EmployeeRepository repo;

    public EmployeeService(EmployeeRepository repo) {
        this.repo = repo;
    }

    public Employee saveEmployee(Employee emp) {  
        if (emp.getEmployeeId() == null || !emp.getEmployeeId().matches("EMP\\d{3}")) {
            throw new IllegalArgumentException("Employee ID must follow format 'EMP' followed by 3 digits");
        }
        if (emp.getEmail() == null || !emp.getEmail().contains("@")) {
            throw new IllegalArgumentException("Must be a valid email");
        }
        if (repo.existsById(emp.getEmployeeId())) {
            throw new IllegalArgumentException("Employee ID must be unique");
        }
        if (repo.findByEmail(emp.getEmail()).isPresent()) {
            throw new IllegalArgumentException("Email address already in use");
        }
        try {
            return repo.save(emp);
        } catch (DataIntegrityViolationException ex) {
            throw new IllegalArgumentException("Database constraint violated");
        }
    }

    public List<Employee> getAll() {
        return repo.findAll();
    }

    public List<Employee> getByDepartment(String dept) {
        return repo.findByDepartment(dept);
    }

    public Employee getById(String id) {
        return repo.findById(id).orElseThrow(() -> new ResourceNotFoundException("Employee not found"));
    }

    public Employee update(String id, Employee e) {
        Employee existing = getById(id);
        existing.setName(e.getName());
        existing.setEmail(e.getEmail());
        existing.setDepartment(e.getDepartment());
        existing.setPosition(e.getPosition());
        existing.setJoiningDate(e.getJoiningDate());
        return repo.save(existing);
    }

    public void delete(String id) {
        repo.deleteById(id);
    }
}