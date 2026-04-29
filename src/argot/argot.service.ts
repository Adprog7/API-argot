import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Argot } from './entities/argot.entity';
import { CreateArgotDto } from './dto/create-argot.dto';
import { UpdateArgotDto } from './dto/update-argot.dto';

@Injectable()
export class ArgotService {
  constructor(
    @InjectRepository(Argot)
    private readonly argotRepository: Repository<Argot>, // On injecte la table Argot
  ) {}

  create(createArgotDto: CreateArgotDto) {
    const nouveauMot = this.argotRepository.create(createArgotDto);
    return this.argotRepository.save(nouveauMot);
  }

  findAll() {
    return this.argotRepository.find();
  }

  findOne(id: number) {
    return this.argotRepository.findOneBy({ id });
  }

  async update(id: number, updateArgotDto: UpdateArgotDto) {
    await this.argotRepository.update(id, updateArgotDto);
    return this.findOne(id); // On renvoie le mot modifié
  }

  remove(id: number) {
    return this.argotRepository.delete(id);
  }
}