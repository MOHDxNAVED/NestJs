import {config} from 'dotenv'
import { DataSource } from 'typeorm'

config();

export default new DataSource({
        type:'postgres',
        host:process.env.DB_HOST,
        port:parseInt(process.env.DB_PORT ?? '5432'),
        username:process.env.DB_USER_NAME,
        password:process.env.DB_PASSWORD,
        database:process.env.DB_DATABASE,
        logging: true,
        synchronize:false,
        entities: ['src/**/*.entity.ts'],
        migrations: ['src/migrations/*.ts'],
});

