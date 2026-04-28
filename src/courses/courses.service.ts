import { Injectable } from '@nestjs/common';

@Injectable()
export class CoursesService {
  private courses: any[] = [];

  create(body: any) {
    const newCourse = {
      id: Date.now(),
      ...body,
    };

    this.courses.push(newCourse);
    return newCourse;
  }

  findAll() {
    return this.courses;
  }

  findOne(id: number) {
    return this.courses.find((course) => course.id === id);
  }

  update(id: number, body: any) {
    const course = this.courses.find((course) => course.id === id);

    if (!course) {
      return { message: 'Course not found' };
    }

    Object.assign(course, body);
    return course;
  }

  remove(id: number) {
    this.courses = this.courses.filter((course) => course.id !== id);
    return { message: 'Course deleted' };
  }
}
