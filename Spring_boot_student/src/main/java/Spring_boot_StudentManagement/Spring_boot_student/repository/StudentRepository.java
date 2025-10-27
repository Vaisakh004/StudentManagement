package Spring_boot_StudentManagement.Spring_boot_student.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import Spring_boot_StudentManagement.Spring_boot_student.model.Student;

@Repository
public interface StudentRepository extends JpaRepository<Student, Integer> {

}
