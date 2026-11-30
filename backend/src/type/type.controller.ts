import { Controller, Post, Get, Body } from '@nestjs/common';
import { TypeService } from './type.service';
import { CreateTypeDto } from './dto/create-type.dto';
import { Type } from './type.entity';
import { Roles } from 'src/auth/decorators/roles.decorator';
import { UseGuards } from '@nestjs/common';
import { RolesGuard } from 'src/auth/gaurds/roles.guard';
import { UserRole } from 'src/auth/enum/user-role.enum';
import { AuthGuard } from '@nestjs/passport';


@Controller('types') 
export class TypeController {
  constructor(private readonly typeService: TypeService) {}

  @Post()
  @UseGuards(AuthGuard('jwt'), RolesGuard) 
  @Roles(UserRole.ADMIN)
  create(@Body() dto: CreateTypeDto): Promise<Type> {
    return this.typeService.create(dto);
  }

  @Get()
  findAll(): Promise<Type[]> {
    return this.typeService.findAll();
  }
}