import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { OpenAI } from 'openai';
import { ClinicInfo, ClinicInfoDocument } from '../schemas/clinic-info.schema';
import { Customer, CustomerDocument } from '../schemas/customer.schema';
import { Appointment, AppointmentDocument } from '../schemas/appointment.schema';

@Injectable()
export class AiChatService {
  private openai: OpenAI;

  constructor(
    private configService: ConfigService,
    @InjectModel(ClinicInfo.name) private clinicInfoModel: Model<ClinicInfoDocument>,
    @InjectModel(Customer.name) private customerModel: Model<CustomerDocument>,
    @InjectModel(Appointment.name) private appointmentModel: Model<AppointmentDocument>,
  ) {
    this.openai = new OpenAI({
      apiKey: this.configService.get<string>('OPENAI_API_KEY'),
    });
  }

  async chat(message: string, sessionData?: any): Promise<any> {
    try {
      // Check if user wants to book appointment
      const isBookingIntent = this.detectBookingIntent(message);
      if (isBookingIntent || sessionData?.bookingFlow || sessionData?.step === 'booking_for') {
        return await this.handleBookingFlow(message, sessionData);
      }

      // Regular chat for information
      const clinicInfo = await this.clinicInfoModel.findOne();
      const systemPrompt = `You are a helpful AI assistant for ${clinicInfo?.name || 'our clinic'}. 
      
Clinic Information:
- Name: ${clinicInfo?.name || 'Health Clinic'}
- Address: ${clinicInfo?.address || 'Not specified'}
- Phone: ${clinicInfo?.phone || 'Not specified'}
- Email: ${clinicInfo?.email || 'Not specified'}
- Services: ${clinicInfo?.services?.join(', ') || 'General healthcare services'}
- Doctors: ${clinicInfo?.doctors?.join(', ') || 'Qualified medical professionals'}
- Timings: Monday-Saturday: 10 AM - 2 PM, 6 PM - 10 PM (Sunday Closed)
- Description: ${clinicInfo?.description || 'We provide quality healthcare services'}

You should help patients with:
- Information about our services and doctors
- Clinic timings and contact information
- General health advice (but always recommend consulting with our doctors)
- If they want to book an appointment, tell them you can help them book it through this chat

Always be professional, helpful, and empathetic.`;

      const completion = await this.openai.chat.completions.create({
        model: 'gpt-3.5-turbo',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: message }
        ],
        max_tokens: 500,
        temperature: 0.7,
      });

      return {
        response: completion.choices[0]?.message?.content || 'I apologize, but I could not process your request at the moment.',
        sessionData: sessionData?.lastBookedCustomer ? { lastBookedCustomer: sessionData.lastBookedCustomer } : null
      };
    } catch (error) {
      console.error('AI Chat error:', error);
      return {
        response: 'I apologize, but I am currently unable to respond. Please contact our clinic directly for assistance.',
        sessionData: null
      };
    }
  }

  private detectBookingIntent(message: string): boolean {
    const bookingKeywords = ['book', 'appointment', 'schedule', 'visit', 'consultation', 'see doctor', 'treatment'];
    return bookingKeywords.some(keyword => message.toLowerCase().includes(keyword));
  }

  private detectCancelIntent(message: string): boolean {
    const cancelKeywords = ['cancel', 'stop', 'quit', 'exit', 'abort', 'end', 'terminate', 'halt', 'discontinue'];
    return cancelKeywords.some(keyword => message.toLowerCase().includes(keyword));
  }

  private async handleBookingFlow(message: string, sessionData: any): Promise<any> {
    const session = sessionData || { bookingFlow: true, step: 'phone' };

    // Check for cancel intent at any step after phone/name
    if (this.detectCancelIntent(message) && (session.customerName || session.customerId || session.step === 'treatment' || session.step === 'date' || session.step === 'time')) {
      return {
        response: "Booking cancelled. Is there anything else I can help you with?",
        sessionData: session.lastBookedCustomer ? { lastBookedCustomer: session.lastBookedCustomer } : null
      };
    }

    // Check if user has previously booked and wants to book again
    if (session.lastBookedCustomer && !session.step) {
      return {
        response: "Do you want to book the appointment for yourself or any other person?",
        sessionData: { ...session, bookingFlow: true, step: 'booking_for' }
      };
    }

    switch (session.step) {
      case 'booking_for':
        return await this.handleBookingForStep(message, session);
      case 'phone':
        return await this.handlePhoneStep(message, session);
      case 'name':
        return await this.handleNameStep(message, session);
      case 'treatment':
        return await this.handleTreatmentStep(message, session);
      case 'date':
        return await this.handleDateStep(message, session);
      case 'time':
        return await this.handleTimeStep(message, session);
      default:
        return {
          response: "I'd be happy to help you book an appointment! Please provide your phone number to get started.",
          sessionData: { bookingFlow: true, step: 'phone' }
        };
    }
  }

  private async handlePhoneStep(message: string, session: any): Promise<any> {
    const phoneRegex = /\b\d{10}\b|\b\d{3}[-.]?\d{3}[-.]?\d{4}\b/;
    const phone = message.match(phoneRegex)?.[0];

    if (!phone) {
      return {
        response: "Please provide a valid 10-digit phone number to proceed with booking.",
        sessionData: { ...session, bookingFlow: true }
      };
    }

    const customer = await this.customerModel.findOne({ phone });

    if (customer) {
      return {
        response: `Hi ${customer.name}, welcome back! What treatment would you like to book an appointment for?\n\nType 'cancel' anytime to cancel the booking.`,
        sessionData: { ...session, step: 'treatment', phone, customerId: customer._id, customerName: customer.name, bookingFlow: true, lastBookedCustomer: { customerId: customer._id, customerName: customer.name, phone } },
        treatments: ['General Medicine', 'Pediatrics', 'Cardiology', 'Dermatology', 'Orthopedics', 'Mental Health', 'Cancel']
      };
    } else {
      return {
        response: "I don't have your details in our system. Could you please provide your full name?",
        sessionData: { ...session, step: 'name', phone, bookingFlow: true }
      };
    }
  }

  private async handleNameStep(message: string, session: any): Promise<any> {
    const name = message.trim();

    if (name.length < 2) {
      return {
        response: "Please provide your full name.",
        sessionData: { ...session, bookingFlow: true }
      };
    }

    const customer = await this.customerModel.create({
      name,
      phone: session.phone,
      email: `${session.phone}@temp.com`
    });

    return {
      response: `Thank you ${name}! Your details have been saved. What treatment would you like to book an appointment for?\n\nType 'cancel' anytime to cancel the booking.`,
      sessionData: { ...session, step: 'treatment', customerId: customer._id, customerName: name, bookingFlow: true, lastBookedCustomer: { customerId: customer._id, customerName: name, phone: session.phone } },
      treatments: ['General Medicine', 'Pediatrics', 'Cardiology', 'Dermatology', 'Orthopedics', 'Mental Health', 'Cancel']
    };
  }

  private async handleTreatmentStep(message: string, session: any): Promise<any> {
    const treatments = ['General Medicine', 'Pediatrics', 'Cardiology', 'Dermatology', 'Orthopedics', 'Mental Health'];
    const selectedTreatment = treatments.find(t => message.toLowerCase().includes(t.toLowerCase()));

    if (!selectedTreatment) {
      return {
        response: "Please select one of the available treatments:",
        sessionData: { ...session, bookingFlow: true },
        treatments: [...treatments, 'Cancel']
      };
    }

    return {
      response: `Great! You've selected ${selectedTreatment}. Please select your preferred date:`,
      sessionData: { ...session, step: 'date', treatment: selectedTreatment, bookingFlow: true },
      availableDates: [...this.getAvailableDates(), 'Cancel']
    };
  }

  private async handleDateStep(message: string, session: any): Promise<any> {
    const dateRegex = /\d{4}-\d{2}-\d{2}/;
    const selectedDate = message.match(dateRegex)?.[0];

    if (!selectedDate) {
      return {
        response: "Please select a valid date from the available options.",
        sessionData: { ...session, bookingFlow: true },
        availableDates: [...this.getAvailableDates(), 'Cancel']
      };
    }

    const availableSlots = await this.getAvailableSlots(selectedDate);

    return {
      response: `Perfect! Here are the available time slots for ${selectedDate}:`,
      sessionData: { ...session, step: 'time', date: selectedDate, bookingFlow: true },
      timeSlots: [...availableSlots, 'Cancel']
    };
  }

  private async handleTimeStep(message: string, session: any): Promise<any> {
    const timeRegex = /\d{1,2}:\d{2}\s?(AM|PM)/i;
    const selectedTime = message.match(timeRegex)?.[0];

    if (!selectedTime) {
      const availableSlots = await this.getAvailableSlots(session.date);
      return {
        response: "Please select a valid time slot from the available options.",
        sessionData: { ...session, bookingFlow: true },
        timeSlots: [...availableSlots, 'Cancel']
      };
    }

    // Create appointment
    const appointment = await this.appointmentModel.create({
      customerId: session.customerId,
      doctor: 'Dr. Available',
      date: new Date(session.date),
      time: selectedTime,
      reason: session.treatment,
      status: 'scheduled'
    });

    return {
      response: `🎉 Appointment booked successfully!\n\nDetails:\n- Patient: ${session.customerName}\n- Treatment: ${session.treatment}\n- Date: ${session.date}\n- Time: ${selectedTime}\n\nWe'll see you then!`,
      sessionData: {
        lastBookedCustomer: {
          customerId: session.customerId,
          customerName: session.customerName,
          phone: session.phone
        }
      },
      appointmentBooked: true
    };
  }

  private getAvailableDates(): string[] {
    const dates: string[] = [];
    const today = new Date();

    for (let i = 1; i <= 14; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);

      // Skip Sundays (0 = Sunday)
      if (date.getDay() !== 0) {
        dates.push(date.toISOString().split('T')[0]);
      }
    }

    return dates;
  }

  private async handleBookingForStep(message: string, session: any): Promise<any> {
    const response = message.toLowerCase();

    if (response.includes('myself') || response.includes('self') || response.includes('me') || response.includes('for self')) {
      return {
        response: `Hi ${session.lastBookedCustomer.customerName}, what treatment would you like to book an appointment for?`,
        sessionData: {
          ...session,
          step: 'treatment',
          phone: session.lastBookedCustomer.phone,
          customerId: session.lastBookedCustomer.customerId,
          customerName: session.lastBookedCustomer.customerName,
          bookingFlow: true
        },
        treatments: ['General Medicine', 'Pediatrics', 'Cardiology', 'Dermatology', 'Orthopedics', 'Mental Health', 'Cancel']
      };
    } else if (response.includes('other') || response.includes('someone') || response.includes('another')) {
      return {
        response: "Please provide the phone number of the person you want to book the appointment for.",
        sessionData: { ...session, step: 'phone', lastBookedCustomer: session.lastBookedCustomer, bookingFlow: true }
      };
    } else {
      return {
        response: "Please specify if you want to book for yourself or another person.",
        sessionData: session
      };
    }
  }

  private async getAvailableSlots(date: string): Promise<string[]> {
    const bookedAppointments = await this.appointmentModel.find({
      date: new Date(date),
      status: { $ne: 'cancelled' }
    });

    const bookedTimes = bookedAppointments.map(apt => apt.time);

    const morningSlots = ['10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM', '12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM'];
    const eveningSlots = ['6:00 PM', '6:30 PM', '7:00 PM', '7:30 PM', '8:00 PM', '8:30 PM', '9:00 PM', '9:30 PM'];

    const allSlots = [...morningSlots, ...eveningSlots];

    return allSlots.filter(slot => !bookedTimes.includes(slot));
  }
}