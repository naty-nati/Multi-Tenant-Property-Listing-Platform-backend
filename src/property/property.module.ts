import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { PropertyController } from './property.controller';
import { PropertyService } from './property.service';
import { Property, PropertySchema } from './schemas/property.schema';
import { CloudinaryService } from './cloudinary.service';
import { AuthModule } from '../auth/auth.module';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Property.name, schema: PropertySchema }]),
    AuthModule,
  ],
  controllers: [PropertyController],
  providers: [PropertyService, CloudinaryService],
})
export class PropertyModule {}

