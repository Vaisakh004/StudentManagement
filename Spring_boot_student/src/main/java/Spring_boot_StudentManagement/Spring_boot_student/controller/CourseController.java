package Spring_boot_StudentManagement.Spring_boot_student.controller;

import org.springframework.web.bind.annotation.*;
import java.util.List;

import Spring_boot_StudentManagement.Spring_boot_student.model.Course;

import Spring_boot_StudentManagement.Spring_boot_student.service.CourseService;

@RestController
@RequestMapping("/api/courses")
@CrossOrigin(origins = "http://localhost:5173")
public class CourseController {

    private final CourseService service;

    public CourseController(CourseService service) {
        this.service = service;
    }

    @PostMapping("/insert")
    public Course insertCourse(@RequestBody Course course) {
        return service.saveCourse(course);
    }

    @GetMapping("/all")
    public List<Course> getAllCourses() {
        return service.getAllCourses();
    }
    @PutMapping("/update/{id}")
    public Course updateCourse(@PathVariable Long id, @RequestBody Course course) {
        return service.updatCourse(id,course);
    }
    // Delete
    @DeleteMapping("/delete/{id}")
    public String deleteCourse(@PathVariable Long id) {
        return service.deleteCourse(id);
    }
}
