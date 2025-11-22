import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
  imports: [CommonModule, FormsModule, HttpClientModule]
})
export class AppComponent {

  apiUrl = "http://localhost:8080/student";  // your backend URL

  studentForm = {
    id: 0,
    fullName: '',
    email: '',
    password: '',
    role: '',
    phoneNumber: '',
    department: '',
    activeStatus: false
  };

  students: any[] = [];

  constructor(private http: HttpClient) {
    this.loadStudents();
  }

  loadStudents() {
    this.http.get<any[]>(this.apiUrl).subscribe(data => {
      this.students = data;
    });
  }

  saveStudent() {
    this.http.post(this.apiUrl, this.studentForm).subscribe(() => {
      alert("Student Added!");
      this.loadStudents();
      this.resetForm();
    });
  }

  deleteStudent(id: number) {
    this.http.delete(`${this.apiUrl}/${id}`).subscribe(() => {
      alert("Deleted Successfully!");
      this.loadStudents();
    });
  }

  editStudent(student: any) {
    this.studentForm = { ...student };
  }

  resetForm() {
    this.studentForm = {
      id: 0,
      fullName: '',
      email: '',
      password: '',
      role: '',
      phoneNumber: '',
      department: '',
      activeStatus: false
    };
  }
}
