"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.pool = void 0;
const pg_1 = require("pg");
const dotenv_1 = __importDefault(require("dotenv"));
// Load environment variables from the .env file
dotenv_1.default.config();
// Create a new Pool instance to manage database connections
exports.pool = new pg_1.Pool({
    // The connection string is read from the DATABASE_URL environment variable
    // This is the variable you set in the Azure App Service configuration
    connectionString: process.env.DATABASE_URL,
    // This part is crucial for connecting to Azure's PostgreSQL
    // It tells the connection to be secure (SSL) but not to fail if the certificate isn't recognized
    ssl: {
        rejectUnauthorized: false
    }
});
