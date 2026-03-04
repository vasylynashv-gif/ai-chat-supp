import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { AuthModule } from './modules/auth.module';
import { CustomersModule } from './modules/customers.module';
import { AppointmentsModule } from './modules/appointments.module';
import { AiChatModule } from './modules/ai-chat.module';
import { StatsController } from './controllers/stats.controller';
import { AppointmentsService } from './services/appointments.service';
import { CustomersService } from './services/customers.service';
import { MongooseModule as MongooseFeatureModule } from '@nestjs/mongoose';
import { Appointment, AppointmentSchema } from './schemas/appointment.schema';
import { Customer, CustomerSchema } from './schemas/customer.schema';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    MongooseModule.forRoot(process.env.MONGODB_URI || 'mongodb://localhost:27017/clinic-management'),
    MongooseFeatureModule.forFeature([
      { name: Appointment.name, schema: AppointmentSchema },
      { name: Customer.name, schema: CustomerSchema },
    ]),
    AuthModule,
    CustomersModule,
    AppointmentsModule,
    AiChatModule,
  ],
  controllers: [StatsController],
  providers: [AppointmentsService, CustomersService],
})
export class AppModule {}
