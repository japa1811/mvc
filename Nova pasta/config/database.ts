import mysql from 'mysql2/promise'
import dotenv from 'dotenv'

//carregar variaveis

dotenv.config();

const pool =mysql.createPool({

    host: process.env.BD_HOST,
    user: process.env.BD_USER,
    password: process.env.BD_PASSWORD,
    database: process.env.BD_DATABASE,
    port: Number(process.env.BD_PORT),



    waitForConnections: true,

    connectionLimit: 10,

    queueLimit: 0

})

export {pool}
