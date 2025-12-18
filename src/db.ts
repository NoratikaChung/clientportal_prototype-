import { Pool } from 'pg';
import dotenv from 'dotenv';

// Load environment variables from the .env file
dotenv.config();

// Create a new Pool instance to manage database connections
export const pool = new Pool({
    // The connection string is read from the DATABASE_URL environment variable
    // This is the variable you set in the Azure App Service configuration
    connectionString: process.env.DATABASE_URL,

    // This part is crucial for connecting to Azure's PostgreSQL
    // It tells the connection to be secure (SSL) but not to fail if the certificate isn't recognized
    ssl: {
        rejectUnauthorized: false
    }
});