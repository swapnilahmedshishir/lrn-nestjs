import {
  Injectable,
  OnModuleInit,
  OnApplicationShutdown,
} from '@nestjs/common';

@Injectable()
export class DatabaseService implements OnModuleInit, OnApplicationShutdown {
  private isConnected = false;

  onModuleInit() {
    this.isConnected = true;
    console.log('database connected!');
  }
  onApplicationShutdown(signal: string) {
    this.isConnected = false;
    console.log(`database Disconnected due to appp shutdown. Signal ${signal}`);
  }
  getStatus() {
    return this.isConnected ? 'connected' : 'Disconnected';
  }
}
