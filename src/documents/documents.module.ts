import { Module } from '@nestjs/common';

import { PrismaModule } from 'prisma/prisma.module';
import { DocumentsController } from './documents.controller';
import { DocumentsService } from './documents.service';
import { ClientsModule, Transport } from '@nestjs/microservices';


@Module({
  imports: [ClientsModule.register([
      {
        name: 'NATS_SERVICE',
        transport: Transport.NATS,
      options: {
      servers: [process.env.NATS_URL],
        }
      },
    ]),],
  controllers: [DocumentsController],
  providers: [DocumentsService],
})
export class DocumentsModule {}