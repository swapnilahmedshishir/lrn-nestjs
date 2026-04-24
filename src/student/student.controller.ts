import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Put,
} from '@nestjs/common';
import { StudentService } from './student.service';

@Controller('student')
export class StudentController {
  constructor(private readonly studentSrvice: StudentService) {}
  @Get()
  getAll() {
    return this.studentSrvice.getAllStudent();
  }
  @Get(':id')
  getByIdStudent(@Param('id') id: string) {
    return this.studentSrvice.getStudentById(Number(id));
  }
  @Post()
  create(@Body() body: { name: string; age: number }) {
    return this.studentSrvice.createStudent(body);
  }
  @Put(':id')
  update(@Param('id') id: string, @Body() body: { name: string; age: number }) {
    return this.studentSrvice.updataStudent(Number(id), body);
  }
  @Patch(':id')
  patch(
    @Param('id') id: string,
    @Body() body: Partial<{ name: string; age: number }>,
  ) {
    return this.studentSrvice.patchStudent(Number(id), body);
  }
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.studentSrvice.deleteStudent(Number(id));
  }
}
