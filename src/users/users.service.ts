import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User } from './users.schema';

@Injectable()
export class UsersService {
  constructor(@InjectModel(User.name) private userModel: Model<User>) {}

  async create(data: Partial<User>) {
    const createdUser = new this.userModel(data);
    return createdUser.save();
  }

 async findByEmail(email: string) {
  console.log("🔍 findByEmail() called with:", email);

  const user = await this.userModel.findOne({ email }).lean();
  console.log("🔎 Found user in DB:", user);

  return user;
}


  async findAll() {
    return this.userModel.find();
  }
}
