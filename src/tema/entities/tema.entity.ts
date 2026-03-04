import { Transform, TransformFnParams } from 'class-transformer';
import { IsNotEmpty, Length } from 'class-validator';
import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity({ name: 'tb_temas' })
export class Tema {
  @PrimaryGeneratedColumn()
  id: number;

  @Transform(({ value }: TransformFnParams) => value?.trim())
  @IsNotEmpty()
  @Length(3, 100, {
    message: 'A descrição deve ter entre 3 e 100 caracteres',
  })
  @Column({ length: 100, nullable: false })
  descricao: string;

  @UpdateDateColumn()
  data: Date;
}
