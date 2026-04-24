import {
  Injectable,
  NotAcceptableException,
  NotFoundException,
} from '@nestjs/common';

@Injectable()
export class StudentService {
  private students = [
    { id: 1, name: 'swapnil', age: 23 },
    { id: 2, name: 'ahmmed', age: 15 },
    { id: 3, name: 'shishir', age: 54 },
  ];
  //get
  getAllStudent() {
    return this.students;
  }
  getStudentById(id: number) {
    const student = this.students.find((s) => s.id == id);
    if (!student) {
      throw new NotAcceptableException('student not Found');
    }
    return student;
  }
  //post
  createStudent(data: { name: string; age: number }) {
    const newStudent = {
      id: Date.now(),
      ...data,
    };
    this.students.push(newStudent);
    return newStudent;
  }
  //put
  updataStudent(id: number, data: { name: string; age: number }) {
    const index = this.students.findIndex((s) => s.id === id);
    if (index === -1) {
      throw new NotFoundException('Student not found!');
    }
    this.students[index] = { id, ...data };
    return this.students[index];
  }
  //patch
  patchStudent(id: number, data: Partial<{ name: string; age: number }>) {
    const student = this.getStudentById(id);
    Object.assign(student, data);
    return student;
  }

  //delete
  deleteStudent(id: number) {
    const index = this.students.findIndex((s) => s.id === id);
    if (index === -1) {
      throw new NotFoundException('Student not Found');
    }
    const deleted = this.students.splice(index, 1);
    return { mesage: 'student deleted', students: deleted[0] };
  }
}
