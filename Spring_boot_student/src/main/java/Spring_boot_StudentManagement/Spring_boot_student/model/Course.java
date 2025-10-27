package Spring_boot_StudentManagement.Spring_boot_student.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class Course {
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	 Long courseid;

	    String courseName;
	     String courseCode;
	   String instructor;
	    int duration; 
	   String description;
	   public Long getCourseid() {
		   return courseid;
	   }
	   public void setCourseid(Long courseid) {
		   this.courseid = courseid;
	   }
	   public String getCourseName() {
		   return courseName;
	   }
	   public void setCourseName(String courseName) {
		   this.courseName = courseName;
	   }
	   public String getCourseCode() {
		   return courseCode;
	   }
	   public void setCourseCode(String courseCode) {
		   this.courseCode = courseCode;
	   }
	   public String getInstructor() {
		   return instructor;
	   }
	   public void setInstructor(String instructor) {
		   this.instructor = instructor;
	   }
	   public int getDuration() {
		   return duration;
	   }
	   public void setDuration(int duration) {
		   this.duration = duration;
	   }
	   public String getDescription() {
		   return description;
	   }
	   public void setDescription(String description) {
		   this.description = description;
	   }
	   public Course(String courseName, String courseCode, String instructor, int duration, String description) {
		super();
		this.courseName = courseName;
		this.courseCode = courseCode;
		this.instructor = instructor;
		this.duration = duration;
		this.description = description;
	   }
	   public Course() {
		super();
	   }
	   @Override
	   public String toString() {
		return "Course [courseid=" + courseid + ", courseName=" + courseName + ", courseCode=" + courseCode
				+ ", instructor=" + instructor + ", duration=" + duration + ", description=" + description + "]";
	   }
	   
	   
	   
}
