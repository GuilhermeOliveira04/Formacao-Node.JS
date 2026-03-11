import { Sequelize } from "sequelize";
import connection  from "../database/database.js";

const User = connection.define('users', {
    name:{
        type: Sequelize.STRING,
        allowNull: false
    },
    email: {
        type: Sequelize.STRING,
        allowNull: false
    },
    password: {
        type: Sequelize.STRING,
        allowNull: false
    }

})


export default User;