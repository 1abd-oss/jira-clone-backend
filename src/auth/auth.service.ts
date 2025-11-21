import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService
  ) {}

  // ========================= REGISTER =========================
  async register(email: string, password: string) {
    const existing = await this.usersService.findByEmail(email);
    if (existing) throw new UnauthorizedException('Email already registered');

    const hashed = await bcrypt.hash(password, 10);

    // Ensure the new user always has a valid role
    const user = await this.usersService.create({
      email,
      password: hashed,
      role: "user",
    });

    return this.signToken(user);
  }

  // ========================= LOGIN =========================
 async login(email: string, password: string) {
  console.log("🔍 Login attempt:", email, password);

  const user = await this.usersService.findByEmail(email);
  console.log("🔎 User found:", user);

  if (!user) throw new UnauthorizedException('Invalid credentials');

  const match = await bcrypt.compare(password, user.password);
  console.log("🔐 Password match:", match);

  if (!match) throw new UnauthorizedException('Invalid credentials');

  return this.signToken(user);
}


  // ========================= SIGN TOKEN =========================
  signToken(user: any) {
    const payload = {
      email: user.email,
      sub: user._id,
      role: user.role, // THIS MUST EXIST IN DB
    };

    return {
      access_token: this.jwtService.sign(payload),
    };
  }
}
