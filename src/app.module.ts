import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ArgotModule } from './argot/argot.module';
import { Argot } from './argot/entities/argot.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'db_argot.sqlite',
      entities: [Argot],
      synchronize: true, 
    }),
    ArgotModule,
  ],
})
export class AppModule {}