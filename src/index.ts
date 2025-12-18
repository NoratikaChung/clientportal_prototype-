import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { pool } from './db'; // Import the database pool from our db.ts file

// Load environment variables
dotenv.config();

const app = express();
// Azure App Service provides the port to listen on via the process.env.PORT variable
const port = process.env.PORT || 8080;

// Middleware Setup
app.use(cors()); // Enables Cross-Origin Resource Sharing, allowing your future frontend to call the API
app.use(express.json()); // Enables the server to read and understand JSON in request bodies

// --- API Routes ---

// A simple health check route to confirm the server is running
app.get('/api/health', (req, res) => {
    res.status(200).json({ status: 'ok', message: 'API is healthy' });
});

// A test route to confirm the database connection is working
app.get('/api/brands', async (req, res) => {
    try {
        // Use the pool to send a query to the database
        const result = await pool.query('SELECT * FROM Brands');
        // Send the results back to the client
        res.status(200).json(result.rows);
    } catch (error) {
        // If there's an error, log it on the server and send a generic error message
        console.error('Error fetching brands:', error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
});

// Start the server and make it listen for incoming requests on the specified port
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});