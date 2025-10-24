import { SkillEntity } from '../../skill/entities/skill.entity';
import { UserEntity } from '../../user/entities/user.entity';
import { Column, Entity, JoinTable, ManyToMany, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';


@Entity('cvs')
export class CvEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ nullable: true })
  name?: string;

  @Column({ nullable: true })
  firstname?: string;

  @Column({ nullable: true })
  age?: number;

  @Column({ nullable: true })
  cin?: string;

  @Column({ nullable: true })
  job?: string;

  @Column({ nullable: true })
  path?: string;

  @ManyToOne(() => UserEntity, (user) => user.cvs, { nullable: true, onDelete: 'SET NULL' })
  user?: UserEntity;

  @ManyToMany(() => SkillEntity, (skill) => skill.cvs, { cascade: true })
  @JoinTable({ name: 'cv_skills' })
  skills?: SkillEntity[];
}
