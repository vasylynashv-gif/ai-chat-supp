import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Appointment, AppointmentDocument } from '../schemas/appointment.schema';
import { CreateAppointmentDto } from '../dto/create-appointment.dto';

@Injectable()
export class AppointmentsService {
  constructor(
    @InjectModel(Appointment.name) private appointmentModel: Model<AppointmentDocument>,
  ) {}

  async create(createAppointmentDto: CreateAppointmentDto): Promise<Appointment> {
    const createdAppointment = new this.appointmentModel(createAppointmentDto);
    return createdAppointment.save();
  }

  async findAll(): Promise<Appointment[]> {
    return this.appointmentModel.find().populate('customerId').exec();
  }

  async findOne(id: string): Promise<Appointment | null> {
    return this.appointmentModel.findById(id).populate('customerId').exec();
  }

  async update(id: string, updateAppointmentDto: Partial<CreateAppointmentDto>): Promise<Appointment | null> {
    return this.appointmentModel.findByIdAndUpdate(id, updateAppointmentDto, { new: true }).populate('customerId').exec();
  }

  async remove(id: string): Promise<Appointment | null> {
    return this.appointmentModel.findByIdAndDelete(id).exec();
  }

  async count(): Promise<number> {
    return this.appointmentModel.countDocuments().exec();
  }

  async getTodayAppointments(): Promise<number> {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    return this.appointmentModel.countDocuments({
      date: { $gte: today, $lt: tomorrow }
    }).exec();
  }

  async getMonthlyStats(): Promise<any[]> {
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

    return this.appointmentModel.aggregate([
      { $match: { date: { $gte: sixMonthsAgo } } },
      {
        $group: {
          _id: {
            year: { $year: '$date' },
            month: { $month: '$date' }
          },
          count: { $sum: 1 }
        }
      },
      { $sort: { '_id.year': 1, '_id.month': 1 } }
    ]).exec();
  }
}