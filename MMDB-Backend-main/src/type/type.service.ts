import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Type } from './type.entity'; 
import { CreateTypeDto } from './dto/create-type.dto';

@Injectable()
export class TypeService {
  constructor(
    @InjectRepository(Type) private typeRepo: Repository<Type>,
  ) {}

  async create(dto: CreateTypeDto): Promise<Type> {
    return this.typeRepo.save(dto);
  }

  findAll(): Promise<Type[]> {
    return this.typeRepo.find();
  }
}