import { Injectable } from '@nestjs/common';

@Injectable()
export class EmployeeService {
  private employees = [
    { id: 1, name: 'swapnil', salary: 20000 },
    { id: 2, name: 'momin', salary: 50000 },
    { id: 3, name: 'gmx', salary: 40000 },
  ];
  getAllEmployes() {
    return this.employees;
  }
  getEmployesById(id: number) {
    return this.employees.find((e) => e.id == id);
  }
}
