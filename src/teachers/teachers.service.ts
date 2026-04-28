import { Injectable } from '@nestjs/common';
import { CreateTeacherDto } from './dto/create-teacher.dto';
import { UpdateTeacherDto } from './dto/update-teacher.dto';
import { Teacher } from './entities/teacher.entity';

@Injectable()
export class TeachersService {
  private teachers: Teacher[] = [];

  create(dto: CreateTeacherDto) {
    const newTeacher: Teacher = {
      id: Date.now(),
      ...dto,
    };
    this.teachers.push(newTeacher);
    return newTeacher;
  }

  findAll() {
    return this.teachers;
  }

  findOne(id: number) {
    return this.teachers.find((t) => t.id === id);
  }

  update(id: number, dto: UpdateTeacherDto) {
    const teacher = this.teachers.find((t) => t.id === id);
    if (!teacher) return null;
    Object.assign(teacher, dto);
    return teacher;
  }

  remove(id: number) {
    this.teachers = this.teachers.filter((t) => t.id !== id);
    return { deleted: true };
  }
}
