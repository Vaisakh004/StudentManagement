package Spring_boot_StudentManagement.Spring_boot_student.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import Spring_boot_StudentManagement.Spring_boot_student.model.Student;
import Spring_boot_StudentManagement.Spring_boot_student.repository.StudentRepository;



@Service
public class StudentService {

    private final StudentRepository repo;

    public StudentService(StudentRepository repo) {
        this.repo = repo;
    }

    public Student saveStudent(Student st) {
        return repo.save(st);
    }
    public List<Student> getAllStudents() {
        return repo.findAll();
    }
    public Student updateStudent(int id, Student newStudent) {
        return repo.findById(id).map(student -> {
            student.setStudent_name(newStudent.getStudent_name());
            student.setStudent_class(newStudent.getStudent_class());
            student.setStparent_name(newStudent.getStparent_name());
            student.setParent_number(newStudent.getParent_number());
            student.setStplace(newStudent.getStplace());
            student.setStemail(newStudent.getStemail());
            return repo.save(student);
        }).orElseThrow(() -> new RuntimeException("Student not found with id: " + id));
    }

    public String deleteStudent(int id) {
        if (repo.existsById(id)) {
            repo.deleteById(id);
            return "Student deleted successfully!";
        } else {
            return "Student not found!";
        }
    }

}

