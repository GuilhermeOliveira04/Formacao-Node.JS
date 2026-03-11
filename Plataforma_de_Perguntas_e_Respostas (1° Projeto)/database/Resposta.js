import { Sequelize } from "sequelize";
import connection from "./database.js";

const Resposta = connection.define('respostas', {
    corpo:{
        type: Sequelize.TEXT,
        allowNull: false
    },
    perguntaId:{
        type: Sequelize.INTEGER,
        allowNull: false
    }
})

Resposta.sync({force: false}).then(() => {
    console.log("Tabela Respostas criada com sucesso!")
})

export default Resposta;