import { Sequelize } from "sequelize";
import 'dotenv/config';

const connection = new Sequelize('guiaperguntas', 'root', process.env.MySQL_PASSWORD, {
    host: 'localhost',
    dialect: 'mysql'
});

export default connection;