import { Body, Controller, Get, Post } from '@nestjs/common';
import { CustomerService } from './customer.service';
import { CreateCustomerDto } from './dto/create.customer.dto';

@Controller('customer')
export class CustomerController {
  constructor(private readonly customerServivce: CustomerService) {}
  @Get()
  getCustomers() {
    return this.customerServivce.getAllCustomers();
  }
  @Post()
  addCustomer(@Body() createCustomerDto: CreateCustomerDto) {
    this.customerServivce.addCustomer(createCustomerDto);
    return createCustomerDto;
  }
}
