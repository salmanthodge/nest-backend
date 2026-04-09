# Database Setup with TypeORM and PostgreSQL

## Configuration

The database is configured in `src/database/typeorm.config.ts` and uses environment variables from the `.env` file.

### Environment Variables

Copy `.env.example` to `.env` and update with your PostgreSQL credentials:

```bash
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=postgres
DB_NAME=nest_db
DB_SSL=false
NODE_ENV=development
```

## Creating Entities

Entities are TypeORM models that map to database tables. Example entity in `src/users/entities/user.entity.ts`:

```typescript
import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  email: string;

  @Column()
  username: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
```

## Module Integration

1. Create an entity file in your feature module
2. Import `TypeOrmModule.forFeature([EntityName])` in your module
3. Inject the repository in your service:

```typescript
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class YourService {
  constructor(
    @InjectRepository(YourEntity)
    private repository: Repository<YourEntity>,
  ) {}
}
```

## Migrations

To create a migration after modifying entities:

```bash
npm run typeorm migration:generate -- -n <migration-name>
npm run typeorm migration:run
```

## Common TypeORM Methods

```typescript
// Find
this.repository.find();
this.repository.findOne({ where: { id } });
this.repository.findBy({ email: 'user@example.com' });

// Create
const entity = this.repository.create({ ...data });
await this.repository.save(entity);

// Update
await this.repository.update(id, { ...updateData });

// Delete
await this.repository.delete(id);
```

## Verifying Connection

Run the application in development mode:

```bash
npm run start:dev
```

You should see TypeORM logs confirming the database connection.
