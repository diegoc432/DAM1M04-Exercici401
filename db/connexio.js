const mysql = require('mysql2/promise');

const pool = mysql.createPool({
    host: 'localhost', 
    user: 'root',
    password: 'diegoc4578',      
    database: 'botiga_db',
    waitForConnections: true,
    connectionLimit: 10
});

module.exports = pool;