package Spring_boot_StudentManagement.Spring_boot_student.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class Student {
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	int student_id;
	String student_name;
	String student_class;
	String stparent_name;
	String parent_number;
	String stplace;
	String stemail;
	public int getStudent_id() {
		return student_id;
	}
	public void setStudent_id(int student_id) {
		this.student_id = student_id;
	}
	public String getStudent_name() {
		return student_name;
	}
	public void setStudent_name(String student_name) {
		this.student_name = student_name;
	}
	public String getStudent_class() {
		return student_class;
	}
	public void setStudent_class(String student_class) {
		this.student_class = student_class;
	}
	public String getStparent_name() {
		return stparent_name;
	}
	public void setStparent_name(String stparent_name) {
		this.stparent_name = stparent_name;
	}
	public String getParent_number() {
		return parent_number;
	}
	public void setParent_number(String parent_number) {
		this.parent_number = parent_number;
	}
	public String getStplace() {
		return stplace;
	}
	public void setStplace(String stplace) {
		this.stplace = stplace;
	}
	public String getStemail() {
		return stemail;
	}
	public void setStemail(String stemail) {
		this.stemail = stemail;
	}
	public Student(String student_name, String student_class, String stparent_name, String parent_number,
			String stplace, String stemail) {
		super();
		this.student_name = student_name;
		this.student_class = student_class;
		this.stparent_name = stparent_name;
		this.parent_number = parent_number;
		this.stplace = stplace;
		this.stemail = stemail;
	}
	public Student() {
		super();
	}
	@Override
	public String toString() {
		return "Student [student_id=" + student_id + ", student_name=" + student_name + ", student_class="
				+ student_class + ", stparent_name=" + stparent_name + ", parent_number=" + parent_number + ", stplace="
				+ stplace + ", stemail=" + stemail + "]";
	}
	
	
	
	
	
	
	

}
