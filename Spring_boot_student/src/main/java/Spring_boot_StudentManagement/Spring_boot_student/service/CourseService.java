package Spring_boot_StudentManagement.Spring_boot_student.service;

import java.util.List;

import org.springframework.stereotype.Service;

import Spring_boot_StudentManagement.Spring_boot_student.model.Course;
import Spring_boot_StudentManagement.Spring_boot_student.repository.CourseRepository;

@Service
public class CourseService {

    private final CourseRepository repo;

    public CourseService(CourseRepository repo) {
        this.repo = repo;
    }

    // ✅ Save a new course
    public Course saveCourse(Course course) {
        return repo.save(course);
    }

    // ✅ Fetch all courses
    public List<Course> getAllCourses() {
        return repo.findAll();
    }
   public Course updatCourse(Long id,Course newCourse ) {
	   return repo.findById(id).map(course -> {
           course.setCourseName(newCourse.getCourseName());
           course.setCourseCode(newCourse.getCourseCode());
           course.setInstructor(newCourse.getInstructor());
           course.setDuration(newCourse.getDuration());
           course.setDescription(newCourse.getDescription());
           return repo.save(course);
       }).orElseThrow(() -> new RuntimeException("Course not found with id: " + id));
   }
   public String deleteCourse(Long id) {
       if (repo.existsById(id)) {
           repo.deleteById(id);
           return "Course deleted successfully!";
       } else {
           return "Course not found!";
       }
   }
}
