import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class EvService {
  constructor(private configurService: ConfigService) {}
  getDbUrl() {
    return this.configurService.get<string>('DATABASE_URL');
  }
}
