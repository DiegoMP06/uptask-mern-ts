import colors from 'colors';
import server from './server';
import logger from './config/logger';

const port = process.env.PORT || 4000;

server.listen(port, () => {
    logger.info(colors.bgGreen.bold(`Servidor corriendo en el puerto ${port}`));
});
