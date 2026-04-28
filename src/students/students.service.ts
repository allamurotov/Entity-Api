import { Injectable } from '@nestjs/common';
import { CreateStudentDto } from './dto/create-student.dto';
import { UpdateStudentDto } from './dto/update-student.dto';
import { Student } from './entities/student.entity';

@Injectable()
export class StudentsService {
  private students: Student[] = [];

  create(dto: CreateStudentDto) {
    const newStudent: Student = {
      id: Date.now(),
      ...dto,
    };
    this.students.push(newStudent);
    return newStudent;
  }

  findAll() {
    return this.students;
  }

  findOne(id: number) {
    return this.students.find((s) => s.id === id);
  }

  update(id: number, dto: UpdateStudentDto) {
    const student = this.students.find((s) => s.id === id);
    if (!student) return null;
    Object.assign(student, dto);
    return student;
  }

  remove(id: number) {
    this.students = this.students.filter((s) => s.id !== id);
    return { deleted: true };
  }
}
