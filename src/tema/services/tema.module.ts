import { Module } from '@nestjs/common';
import { Tema } from '../entities/tema.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TemaService } from './tema.service';
import { TemaController } from '../controllers/tema.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Tema])],
  controllers: [TemaController],
  providers: [TemaService],
})
export class TemaModule {}
