import { Transform, TransformFnParams } from 'class-transformer';
import { IsNotEmpty, Length } from 'class-validator';
import {
  Column,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Postagem } from '../../postagem/entities/postagem.entity';

@Entity({ name: 'tb_temas' })
export class Tema {
  @PrimaryGeneratedColumn()
  id: number;

  @Transform(({ value }: TransformFnParams) => value?.trim())
  @IsNotEmpty()
  @Column({ length: 100, nullable: false })
  @Length(5, 100, {
    message: 'A descrição deve ter entre 5 e 100 caracteres',
  })
  descricao: string;

  @UpdateDateColumn()
  data: Date;

  @OneToMany(() => Postagem, (postagem) => postagem.tema)
    postagem: Postagem[]; // chave estrangeira para a entidade postagem, indicando que um tema pode ter várias postagens
}
