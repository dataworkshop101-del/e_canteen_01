const mysql = require("mysql2/promise");

const dbConfig = {
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "1234",
    database: process.env.DB_NAME || "canteen_db",
    waitForConnections: true,
    connectionLimit: 10
};

if (process.env.DB_SOCKET_PATH) {
    dbConfig.socketPath = process.env.DB_SOCKET_PATH;
} else {
    dbConfig.host = process.env.DB_HOST || "localhost";
}

const pool = mysql.createPool(dbConfig);

module.exports = pool;