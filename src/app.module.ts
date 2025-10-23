import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { TodoModule } from './todo/todo.module';
import { TodoController } from './todo/todo.controller';
import { AuthMiddleware } from './middlewares/auth.middleware';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserModule } from './user/user.module';
import { CvModule } from './cv/cv.module';
import { SkillModule } from './skill/skill.module';

@Module({
  imports: [
  TodoModule,
  TypeOrmModule.forRoot({
    type: 'mysql',
    host: 'localhost',
    port: 3306,
    username: 'root',
    password: '',
    database: 'project_db',
    entities: [__dirname + '/**/*.entity{.ts,.js}'],
    synchronize: true, // leave only in dev
  }),
    
  TodoModule,
    
  UserModule,
    
  CvModule,
    
  SkillModule],
  controllers: [],
  providers: [],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(AuthMiddleware)
      .forRoutes(TodoController);
  }
}
