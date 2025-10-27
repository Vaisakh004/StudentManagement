package Spring_boot_StudentManagement.Spring_boot_student.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import Spring_boot_StudentManagement.Spring_boot_student.model.Student;
import Spring_boot_StudentManagement.Spring_boot_student.service.StudentService;

import java.util.List;

@RestController
@RequestMapping("/api/students")
@CrossOrigin(origins = "http://localhost:5173") // 👈 for Vite (default port 5173)
public class StudentController {

    @Autowired
    private StudentService service;

    @PostMapping("/insert")
    public Student insertStudent(@RequestBody Student student) {
        return service.saveStudent(student);
    }

    @GetMapping("/all")
    public List<Student> getAllStudents() {
        return service.getAllStudents();
    }
    // Update
    @PutMapping("/update/{id}")
    public Student updateStudent(@PathVariable int id, @RequestBody Student student) {
        return service.updateStudent(id, student);
    }

    // Delete
    @DeleteMapping("/delete/{id}")
    public String deleteStudent(@PathVariable int id) {
        return service.deleteStudent(id);
    }
}
