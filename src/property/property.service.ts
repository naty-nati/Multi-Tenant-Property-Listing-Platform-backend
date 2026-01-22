import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Property, PropertyDocument } from './schemas/property.schema';
import { CreatePropertyDto } from './dto/create-property.dto';
import { CloudinaryService } from './cloudinary.service';
import { Express } from 'express';

@Injectable()
export class PropertyService {
  constructor(
    @InjectModel(Property.name) private propertyModel: Model<PropertyDocument>,
    private cloudinaryService: CloudinaryService,
  ) {}

  async create(
    createPropertyDto: CreatePropertyDto,
    files: Express.Multer.File[],
    ownerId?: string,
  ) {
    let imageUrls: string[] = [];

    // Upload images to Cloudinary if provided
    if (files && files.length > 0) {
      imageUrls = await this.cloudinaryService.uploadMultipleImages(files);
    }

    // Create property
    const property = await this.propertyModel.create({
      ...createPropertyDto,
      images: imageUrls,
      ownerId,
    });

    return property;
  }

  async findAll(ownerId?: string) {
    const query = ownerId ? { ownerId } : {};
    return this.propertyModel.find(query).populate('ownerId', 'name email').exec();
  }

  async findAllPublic(filters: any = {}, skip: number = 0, limit: number = 10) {
    const properties = await this.propertyModel
      .find(filters)
      .populate('ownerId', 'name email')
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 })
      .exec();

    const total = await this.propertyModel.countDocuments(filters).exec();

    return {
      properties,
      pagination: {
        page: Math.floor(skip / limit) + 1,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    };
  }

  async findOne(id: string, ownerId?: string) {
    const query: any = { _id: id };
    if (ownerId) {
      query.ownerId = ownerId;
    }

    const property = await this.propertyModel
      .findOne(query)
      .populate('ownerId', 'name email')
      .exec();

    return property;
  }

  async findOnePublic(id: string) {
    const property = await this.propertyModel
      .findById(id)
      .populate('ownerId', 'name email')
      .exec();

    if (!property) {
      throw new NotFoundException('Property not found');
    }

    // Add contact message if phone number exists
    const propertyObj = property.toObject();
    if (propertyObj.phone) {
      return {
        ...propertyObj,
        contactMessage: `To get this property, please call or contact us at ${propertyObj.phone}`,
      };
    }

    return property;
  }

  async update(id: string, updatePropertyDto: any) {
    const property = await this.propertyModel
      .findByIdAndUpdate(id, updatePropertyDto, { new: true })
      .populate('ownerId', 'name email')
      .exec();

    if (!property) {
      throw new NotFoundException('Property not found');
    }

    return property;
  }

  async remove(id: string) {
    const property = await this.propertyModel.findByIdAndDelete(id).exec();

    if (!property) {
      throw new NotFoundException('Property not found');
    }

    // Optionally delete images from Cloudinary
    // You can implement this if needed

    return { message: 'Property deleted successfully' };
  }
}

