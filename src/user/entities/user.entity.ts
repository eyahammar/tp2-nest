import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { CvEntity } from '../../cv/entities/cv.entity';

@Entity('users')
export class UserEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true, nullable: true })
  username: string;

  @Column({ unique: true, nullable: true })
  email: string;

  @Column({ nullable: true })
  password?: string;

  @OneToMany(() => CvEntity, (cv: CvEntity) => cv.user)
  cvs?: CvEntity[];
}
