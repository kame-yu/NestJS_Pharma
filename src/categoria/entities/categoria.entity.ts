import {
  Column,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Produto } from '../../produto/entities/produto.entity';

@Entity({ name: 'tb_categorias' })
export class Categoria {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 100, nullable: false })
  nome: string; // nome categoria (ex: Analgésicos, Antibióticos, etc.)

  @Column({ length: 255, nullable: true })
  descricao: string;

  @UpdateDateColumn()
  dataAtualizacao: Date;

  @OneToMany(() => Produto, (produto) => produto.categoria)
  produto: Produto[];
}
