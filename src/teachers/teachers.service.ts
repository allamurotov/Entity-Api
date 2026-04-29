import { Injectable } from '@nestjs/common';

@Injectable()
export class TeachersService {
  private teachers: any[] = [];

  create(body: any) {
    const newTeacher = {
      id: Date.now(),
      ...body,
    };

    this.teachers.push(newTeacher);
    return newTeacher;
  }

  findAll() {
    return this.teachers;
  }

  findOne(id: number) {
    return this.teachers.find((teacher) => teacher.id === id);
  }

  update(id: number, body: any) {
    const teacher = this.teachers.find((teacher) => teacher.id === id);

    if (!teacher) {
      return { message: 'Teacher not found' };
    }

    Object.assign(teacher, body);
    return teacher;
  }

  remove(id: number) {
    this.teachers = this.teachers.filter((teacher) => teacher.id !== id);
    return { message: 'Teacher deleted' };
  }
}
