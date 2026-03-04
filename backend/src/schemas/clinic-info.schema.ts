import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type ClinicInfoDocument = ClinicInfo & Document;

@Schema({ timestamps: true })
export class ClinicInfo {
  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  address: string;

  @Prop({ required: true })
  phone: string;

  @Prop({ required: true })
  email: string;

  @Prop({ type: [String], required: true })
  services: string[];

  @Prop({ type: [String], required: true })
  doctors: string[];

  @Prop({ required: true })
  timings: string;

  @Prop()
  description: string;
}

export const ClinicInfoSchema = SchemaFactory.createForClass(ClinicInfo);