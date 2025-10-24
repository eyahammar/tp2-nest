import { CvEntity } from '../../cv/entities/cv.entity';
import { Column, Entity, ManyToMany, PrimaryGeneratedColumn } from 'typeorm';

@Entity('skills')
export class SkillEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  designation: string;

  @ManyToMany(() => CvEntity, (cv) => cv.skills)
  cvs?: CvEntity[];
}
