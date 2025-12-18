"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const dotenv_1 = __importDefault(require("dotenv"));
const db_1 = require("./db"); // Import the database pool from our db.ts file
// Load environment variables
dotenv_1.default.config();
const app = (0, express_1.default)();
// Azure App Service provides the port to listen on via the process.env.PORT variable
const port = process.env.PORT || 8080;
// Middleware Setup
app.use((0, cors_1.default)()); // Enables Cross-Origin Resource Sharing, allowing your future frontend to call the API
app.use(express_1.default.json()); // Enables the server to read and understand JSON in request bodies
// --- API Routes ---
// A simple health check route to confirm the server is running
app.get('/api/health', (req, res) => {
    res.status(200).json({ status: 'ok', message: 'API is healthy' });
});
// A test route to confirm the database connection is working
app.get('/api/brands', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        // Use the pool to send a query to the database
        const result = yield db_1.pool.query('SELECT * FROM Brands');
        // Send the results back to the client
        res.status(200).json(result.rows);
    }
    catch (error) {
        // If there's an error, log it on the server and send a generic error message
        console.error('Error fetching brands:', error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
}));
// Start the server and make it listen for incoming requests on the specified port
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
