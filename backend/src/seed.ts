import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { getModelToken } from '@nestjs/mongoose';
import { ClinicInfo } from './schemas/clinic-info.schema';
import { User } from './schemas/user.schema';
import * as bcrypt from 'bcryptjs';

async function seed() {
  const app = await NestFactory.createApplicationContext(AppModule);
  
  const clinicInfoModel = app.get(getModelToken(ClinicInfo.name));
  const userModel = app.get(getModelToken(User.name));

  // Seed clinic info
  const existingClinic = await clinicInfoModel.findOne();
  if (!existingClinic) {
    await clinicInfoModel.create({
      name: 'HealthCare Plus Clinic',
      address: '123 Medical Center Drive, Health City, HC 12345',
      phone: '+1 (555) 123-4567',
      email: 'info@healthcareplus.com',
      services: [
        'General Medicine',
        'Pediatrics',
        'Cardiology',
        'Dermatology',
        'Orthopedics',
        'Mental Health',
        'Preventive Care',
        'Emergency Care'
      ],
      doctors: [
        'Dr. Sarah Johnson - General Medicine',
        'Dr. Michael Chen - Cardiology',
        'Dr. Emily Rodriguez - Pediatrics',
        'Dr. David Thompson - Orthopedics',
        'Dr. Lisa Wang - Dermatology'
      ],
      timings: 'Monday-Friday: 8:00 AM - 6:00 PM, Saturday: 9:00 AM - 4:00 PM, Sunday: Closed',
      description: 'HealthCare Plus Clinic is a comprehensive medical facility providing quality healthcare services to our community. Our experienced team of doctors and medical professionals are committed to delivering personalized care in a comfortable and modern environment.'
    });
    console.log('Clinic info seeded successfully');
  }

  // Seed admin user
  const existingAdmin = await userModel.findOne({ email: 'admin@clinic.com' });
  if (!existingAdmin) {
    const hashedPassword = await bcrypt.hash('admin123', 10);
    await userModel.create({
      name: 'Admin User',
      email: 'admin@clinic.com',
      password: hashedPassword,
      role: 'admin'
    });
    console.log('Admin user created: admin@clinic.com / admin123');
  }

  await app.close();
}

seed().catch(console.error);