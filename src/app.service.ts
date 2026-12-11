import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {

  getHelloFromService(): string {
    return 'Hello World!';
  }

}
