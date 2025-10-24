import { NestFactory } from '@nestjs/core';
import { AppModule } from '../app.module';
import { CvService } from '../cv/cv.service';
import { UserService } from '../user/user.service';
import { SkillService } from '../skill/skill.service';
import { randFullName, randEmail, randJobTitle, randNumber, randWord } from '@ngneat/falso';
import { SkillEntity } from '../skill/entities/skill.entity';

async function bootstrap() {
  // lhne we create application context(standalone)
  const app = await NestFactory.createApplicationContext(AppModule);

  const userService = app.get(UserService);
  const cvService = app.get(CvService);
  const skillService = app.get(SkillService);


  const skills: SkillEntity[] = [];
  for (let i = 0; i < 4; i++) {
    const skill = await skillService.create({ designation: randWord() });
    skills.push(skill);
  }

  for (let i = 0; i < 3; i++) {
    const user = await userService.create({
      username: randFullName(),
      email: randEmail(),
      password: '123456',
    });

    const cv = await cvService.create({
      name: user.username.split(' ')[0],
      firstname: user.username.split(' ')[1] ,
      age: randNumber({ min: 20, max: 50 }),
      cin: String(randNumber({ min: 10000000, max: 99999999 })),
      job: randJobTitle(),
      path: 'uploads/test.pdf',
      userId: user.id,
      skillsIds: skills.slice(0, 2).map(s => s.id),
    });

    console.log(` Created CV for ${user.username}`);
  }

  console.log(' Seeding finished!');
  await app.close();
}

bootstrap();
