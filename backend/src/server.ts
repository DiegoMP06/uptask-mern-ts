import express, { Express } from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import { connectDB } from './config/db';
import ProjectRoutes from './routes/ProjectRoutes';
import AuthRoutes from './routes/AuthRoutes';
import { corsConfig } from './config/cors';
import morgan from 'morgan';

dotenv.config();

connectDB();

const app: Express = express();

app.use(cors(corsConfig));

app.use(morgan('dev'));

app.use(express.json());

app.use('/api/auth', AuthRoutes);
app.use('/api/projects', ProjectRoutes);

export default app;
