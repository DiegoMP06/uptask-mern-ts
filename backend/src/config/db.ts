import dns from 'node:dns';
import mongoose, { MongooseError } from 'mongoose';
import colors from 'colors';
import { exit } from 'node:process';
import logger from './logger';

dns.setServers(['8.8.8.8', '1.1.1.1']);

export const connectDB = async () => {
    try {
        const { connection } = await mongoose.connect(process.env.DB_URL || '');
        const url = `${connection.host}:${connection.port}`;

        logger.info(colors.bgCyan.bold(`MongoDB conectado en: ${url}`));
    } catch (error) {
        logger.error(
            colors.red.bgYellow.bold(
                `Error: ${(error as MongooseError).message}`,
            ),
            // colors.red.bgYellow.bold('No se pudo conectar a la base de datos')
        );
        exit(1);
    }
};
