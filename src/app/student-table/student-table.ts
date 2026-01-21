import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-student-table',
  imports: [CommonModule, FormsModule],
  templateUrl: './student-table.html',
  styleUrl: './student-table.css',
})
export class StudentTable {
  students = [
    { rollNo: 1, name: "Aysuh", isActive: true },
    { rollNo: 2, name: "Khushi", isActive: true },
    { rollNo: 3, name: "Shivam", isActive: false },
    { rollNo: 4, name: "Abhijeet", isActive: true },
    { rollNo: 5, name: "Shyam", isActive: true },
    { rollNo: 6, name: "Yash", isActive: false }
  ]

  newStudentFormShow = false;

  showHideNewStudentForm() {
    this.newStudentFormShow = !this.newStudentFormShow;
  }

  newStudentName: any = null;
  newStudentRollNo: number = 0;
  createNewStudent() {
    this.students.push(
      { rollNo: this.newStudentRollNo, name: this.newStudentName, isActive: false }
    )
  }
}
