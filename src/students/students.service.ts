import { Injectable } from '@nestjs/common';

@Injectable()
export class StudentsService {
  private students: any[] = [];

  create(body: any) {
    const newStudent = {
      id: Date.now(),
      ...body,
    };

    this.students.push(newStudent);
    return newStudent;
  }

  findAll() {
    return this.students;
  }

  findOne(id: number) {
    return this.students.find((student) => student.id === id);
  }

  update(id: number, body: any) {
    const student = this.students.find((student) => student.id === id);

    if (!student) {
      return { message: 'Student not found' };
    }

    Object.assign(student, body);
    return student;
  }

  remove(id: number) {
    this.students = this.students.filter((student) => student.id !== id);
    return { message: 'Student deleted' };
  }
}