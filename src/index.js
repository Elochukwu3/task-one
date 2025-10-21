import 'dotenv/config'; 
import express from 'express';
import { setRoutes } from './routes/strings.js';
import errorHandler from './middlewares/errorHandler.js';
import databaseConnection from './config/db.js';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json());

databaseConnection()

setRoutes(app);

app.use(errorHandler);

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
export { app };