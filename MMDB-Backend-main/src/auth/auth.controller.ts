import { Body, ConflictException, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthRegisterDto } from './dto/auth-register.dto'; 
import { AuthLoginDto } from './dto/auth-login.dto';

@Controller('auth') 
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register') 
  async register(@Body() dto: AuthRegisterDto): Promise<{ message: string }> {
    return this.authService.register(dto);
  }

  @Post('login') 
  async login(@Body() dto: AuthLoginDto): Promise<{ accessToken: string }> {
    return this.authService.login(dto);
  }

}