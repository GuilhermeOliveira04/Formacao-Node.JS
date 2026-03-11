import { Sequelize } from "sequelize";
import 'dotenv/config';


const connection = new Sequelize(
    "guiapress",
    "root",
    process.env.MySQL_PASSWORD,
    {
        host: "localhost",
        dialect: "mysql",
        timezone: "-03:00"
    }
)

export default connection;