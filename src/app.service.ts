import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello dsdsdWorld!';
  }

  calc() {
    return 23+3;
  }
}
