import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AiChatService } from '../services/ai-chat.service';
import { AiChatController } from '../controllers/ai-chat.controller';
import { ClinicInfo, ClinicInfoSchema } from '../schemas/clinic-info.schema';
import { Customer, CustomerSchema } from '../schemas/customer.schema';
import { Appointment, AppointmentSchema } from '../schemas/appointment.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: ClinicInfo.name, schema: ClinicInfoSchema },
      { name: Customer.name, schema: CustomerSchema },
      { name: Appointment.name, schema: AppointmentSchema },
    ]),
  ],
  controllers: [AiChatController],
  providers: [AiChatService],
})
export class AiChatModule {}