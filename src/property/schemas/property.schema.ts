import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type PropertyDocument = Property & Document;

@Schema({ timestamps: true })
export class Property {
  @Prop({ required: true })
  title: string;

  @Prop({ required: true })
  description: string;

  @Prop({ required: true })
  location: string;

  @Prop({ required: true, type: Number })
  price: number;

  @Prop()
  phone: string;

  @Prop({ type: [String], default: [] })
  images: string[];

  @Prop({ type: String, ref: 'User' })
  ownerId?: string;
}

export const PropertySchema = SchemaFactory.createForClass(Property);

