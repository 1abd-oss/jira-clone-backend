import { Controller, Get, UseGuards, Request } from '@nestjs/common';
import { UsersService } from './users.service';
import { AuthGuard } from '@nestjs/passport';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  /** -------------------------------
   *  GET /users (admin & user)
   *  Used in BoardDragDrop to list assignees
   --------------------------------*/
  @UseGuards(AuthGuard('jwt'))
  @Get()
  async getAllUsers() {
    return this.usersService.findAll();
  }

  /** -------------------------------
   *  GET /users/me (authenticated)
   *  Returns the logged-in user
   --------------------------------*/
  @UseGuards(AuthGuard('jwt'))
  @Get('me')
  async getMe(@Request() req) {
    const user = await this.usersService.findByEmail(req.user.email);

    return {
      _id: user?._id,
      email: user?.email,
      role: user?.role,
    };
  }
}
