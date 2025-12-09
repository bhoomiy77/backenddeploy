const mysql = require('mysql2');

const connection = mysql.createConnection({
    host: process.env.DB_HOST,
    user:process.env.DB_USER,
    port:process.env.DB_PORT,
    password:process.env.DB_PASSWORD,
    database:process.env.DB_DATABASE
})

connection.connect(function(err){
    if (err){
        console.log('Error.....', err.sqlMessage)
    }
    else{
        console.log("Connected.....")
    }
})
module.exports = connection;