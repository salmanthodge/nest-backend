import { Module, OnModuleInit } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';
import { typeormConfig } from './typeorm.config';

@Module({
  imports: [TypeOrmModule.forRoot(typeormConfig())],
})
export class DatabaseModule implements OnModuleInit {
  constructor(private dataSource: DataSource) {}

  async onModuleInit() {
    if (this.dataSource.isInitialized) {
      const dbConfig = this.dataSource.options as any;
      console.log(`\n🗄️  Database connected successfully!`);
      console.log(`📊 Database: ${dbConfig.database} on ${dbConfig.host}:${dbConfig.port}\n`);
    }
  }
}

