import { Module } from '@nestjs/common';
import { Postagem } from '../entities/postagem.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PostagemService } from './postagem.service';
import { PostagemController } from '../controllers/postagem.controller';
import { TemaModule } from '../../tema/services/tema.module';

@Module({
  imports: [TypeOrmModule.forFeature([Postagem]), TemaModule], // REGISTRA A ENTIDADE POSTAGEM NO MÓDULO PARA QUE POSSA SER USADA PELO REPOSITÓRIO DO TYPEORM
  controllers: [PostagemController],
  providers: [PostagemService],
  exports: [],
})
export class PostagemModule {}
