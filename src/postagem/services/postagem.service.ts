import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Postagem } from '../entities/postagem.entity';
import { DeleteResult, ILike, Repository } from 'typeorm';
import { TemaService } from '../../tema/services/tema.service';

// classe repository fornece métodos para realizar operações de banco de dados, como criar, ler, atualizar e excluir registros da entidade Postagem. Ao injetar o repositório, podemos usar esses métodos para gerenciar os dados relacionados às postagens no banco de dados.

@Injectable() // DECORAÇÃO QUE PERMITE QUE ESSA CLASSE SEJA INJETADA EM OUTRAS PARTES DO PROJETO
export class PostagemService {
  constructor(
    @InjectRepository(Postagem) // INJETANDO O REPOSITÓRIO DA ENTIDADE POSTAGEM PARA QUE POSSAMOS REALIZAR OPERAÇÕES DE BANCO DE DADOS COM ELA
    private postagemRepository: Repository<Postagem>, // VARIÁVEL QUE RECEBE O REPOSITÓRIO INJETADO, PERMITINDO ACESSAR MÉTODOS PARA GERENCIAR OS DADOS DA ENTIDADE POSTAGEM NO BANCO DE DADOS
    private readonly temaService: TemaService, //Injeta serviço de tema pra usar seus métodos dentro do serviço Postagem
  ) {}

  // Promise é uma promessa de que a função findAll() retornará todos os objetos da postagem
  async findAll(): Promise<Postagem[]> {
    // Método assíncrono que retorna uma promessa de um array de postagens
    // SELECT * FROM tb_postagens
    return this.postagemRepository.find({
      relations: {
        tema: true,
        usuario: true
      },
    }); // Usa o repositório para buscar todas as postagens no banco de dados e retorna o resultado
  }
  async findById(id: number): Promise<Postagem> {
    // SELECT * FROM tb_postagens WHERE id =?;
    const postagem = await this.postagemRepository.findOne({
      where: {
        id,
      },
      relations: {
        tema: true,
        usuario: true
      },
    });

    if (!postagem)
      throw new HttpException('Postagem não encontrada!', HttpStatus.NOT_FOUND);

    return postagem;
  }

  async findAllByTitulo(titulo: string): Promise<Postagem[]> {
    return this.postagemRepository.find({
      where: {
        titulo: ILike(`%${titulo}%`),
      },
      relations: {
        tema: true,
        usuario: true
      },
    });
  }

  async create(postagem: Postagem): Promise<Postagem> {
    await this.temaService.findById(postagem.tema.id); // Verifica se o tema existe, se não existir lança uma EXCEPTION HTTP com STATUS NOT_FOUND

    //INSERT INTO tb_postagens (titulo, texto) VALUES(?, ?);
    return await this.postagemRepository.save(postagem);
  }

  async update(postagem: Postagem): Promise<Postagem> {
    if (!postagem.id || postagem.id <= 0)
      throw new HttpException(
        'O ID da postagem é inválido!',
        HttpStatus.BAD_REQUEST,
      );

    await this.findById(postagem.id);

    await this.temaService.findById(postagem.tema.id);

    // UPDATE tb_postagens SET titulo = ?,
    // texto = ? ,
    // data = CURRENT_TIMESTAMP()
    // WHERE id = ?;
    return this.postagemRepository.save(postagem);
  }

  async delete(id: number): Promise<DeleteResult> {
    await this.findById(id);

    // DELETE tb_postagens FROM id = ?;
    return this.postagemRepository.delete(id);
  }
}