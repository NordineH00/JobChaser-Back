import { Module } from '@nestjs/common';
import { AuthModule } from './auth/auth.module';
import { ConfigModule } from '@nestjs/config';
import { UsersModule } from './users/users.module';
import { EventsModule } from './events/events.module';
import { ApplicationsModule } from './applications/applications.module';
import { CompaniesModule } from './companies/companies.module';
import { AddressModule } from './address/address.module';
import {ClientsModule, Transport} from '@nestjs/microservices'
import { DocumentsModule } from './documents/documents.module';

@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true }),

  

    AuthModule, UsersModule, EventsModule, ApplicationsModule, CompaniesModule, AddressModule, DocumentsModule],

})
export class AppModule { }

