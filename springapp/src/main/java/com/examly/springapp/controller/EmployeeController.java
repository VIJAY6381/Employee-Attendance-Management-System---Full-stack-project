
package com.examly.springapp.controller;

import com.examly.springapp.model.Employee;
import com.examly.springapp.service.EmployeeService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/employees")
@CrossOrigin(origins = "https://8081-cdebddaedbaaafbbeffacbabff.premiumproject.examly.io")
public class EmployeeController {

    private final EmployeeService service;

    public EmployeeController(EmployeeService service) {
        this.service = service;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Object create(@Valid @RequestBody Employee e) {
        return service.saveEmployee(e);
    }

    @GetMapping
    public List<Employee> getAll(@RequestParam(required = false) String department) {
        return department != null ? service.getByDepartment(department) : service.getAll();
    }
    
    @GetMapping("/{id}")
    public Employee getById(@PathVariable String id) {
    return service.getById(id);
    }
    
    @PutMapping("/{id}")
    public Employee update(@PathVariable String id, @Valid @RequestBody Employee e) {
        return service.update(id, e);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable String id) {
        service.delete(id);
    }
}
