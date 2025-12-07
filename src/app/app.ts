import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  Firestore,
  collection,
  collectionData,
  addDoc,
  doc,
  deleteDoc,
  updateDoc
} from '@angular/fire/firestore';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {

  title = signal('APPDEV Angular with Firebase Demonstration with Student Management System');

  studentName = signal('');
  studentPassword = signal('');
  studentCourse = signal('');
  studentEmail = signal('');
  studentUsername = signal('');

  students: any[] = [];

  constructor(private firestore: Firestore) {
    const studentsCollection = collection(this.firestore, 'students');

    collectionData(studentsCollection, { idField: 'id' })
      .subscribe(data => {
        this.students = data;
      });
  }

  addStudent() {
    const name = this.studentName();
    const password = this.studentPassword();
    const course = this.studentCourse();
    const email = this.studentEmail();
    const username = this.studentUsername();

    if (name && password && course && email && username) {
      const studentsCollection = collection(this.firestore, 'students');
      addDoc(studentsCollection, { name, password, course, email, username });

      this.studentName.set('');
      this.studentPassword.set('');
      this.studentCourse.set('');
      this.studentEmail.set('');
      this.studentUsername.set('');
    }
  }

  deleteStudent(id: string) {
    const studentDoc = doc(this.firestore, `students/${id}`);
    deleteDoc(studentDoc);
  }

  // 🔥 FIXED update function — correct order + includes password
  updateStudent(id: string, name: string, email: string, course: string, username: string, password: string) {
    const studentDoc = doc(this.firestore, `students/${id}`);

    updateDoc(studentDoc, {
      name,
      email,
      course,
      username,
      password
    });
  }
}
