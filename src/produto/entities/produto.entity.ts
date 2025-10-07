import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Categoria } from '../../categoria/entities/categoria.entity';

@Entity({ name: 'tb_produtos' })
export class Produto {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 100, nullable: false })
  nome: string;

  @Column({ length: 255, nullable: true })
  descricao: string;

  @Column('decimal', { precision: 10, scale: 2, nullable: false })
  preco: number;

  @Column({ length: 100, nullable: true })
  fabricante: string;

  @Column({ default: false })
  necessitaPrescricao: boolean;

  @UpdateDateColumn()
  dataAtualizacao: Date;

  @ManyToOne(() => Categoria, (categoria) => categoria.produto, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'categoria_id' })
  categoria: Categoria;
}
