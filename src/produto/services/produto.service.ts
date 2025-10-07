import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DeleteResult, ILike, Repository } from 'typeorm';
import { CategoriaService } from '../../categoria/services/categoria.service';
import { Produto } from '../entities/produto.entity';

@Injectable()
export class ProdutoService {
  constructor(
    @InjectRepository(Produto)
    private produtoRepository: Repository<Produto>,
    private categoriaService: CategoriaService,
  ) {}

  async findAll(): Promise<Produto[]> {
    return this.produtoRepository.find({
      relations: { categoria: true },
    });
  }

  async findById(id: number): Promise<Produto> {
    const produto = await this.produtoRepository.findOne({
      where: { id },
      relations: { categoria: true },
    });

    if (!produto) {
      throw new NotFoundException('Produto não encontrado');
    }
    return produto;
  }

  async findByNome(nome: string): Promise<Produto> {
    const produto = await this.produtoRepository.findOne({
      where: { nome: ILike(`%${nome}%`) },
      relations: { categoria: true },
    });

    if (!produto) {
      throw new NotFoundException('Produto não encontrado');
    }
    return produto;
  }

  async create(produto: Produto): Promise<Produto> {
    await this.categoriaService.findById(produto.categoria.id);
    return this.produtoRepository.save(produto);
  }

  async update(produto: Produto): Promise<Produto> {
    const produtoExistente = await this.findById(produto.id);
    await this.categoriaService.findById(produto.categoria.id);

    if (!produtoExistente) {
      throw new NotFoundException('Produto não encontrado');
    }
    return this.produtoRepository.save(produto);
  }

  async delete(id: number): Promise<DeleteResult> {
    const produtoExistente = await this.findById(id);
    if (!produtoExistente) {
      throw new NotFoundException('Produto não encontrado');
    }
    return await this.produtoRepository.delete(id);
  }
}
