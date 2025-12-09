const connection = require('../../Model/dbConnect')


const getbank = (req, res) => {
    let query = 'SELECT * FROM products';

    connection.query(query, function(error, result){
        if (error){
            console.log("Error...", error.sqlMessage);
        }
        else{
            res.send(result);
        }
    })
}

const postbank = (req, res) =>{
    const data = req.body;
    const query = "INSERT INTO products SET ?";
    connection.query(query, data , function(error, result){
        if (error){
            console.log("Error", error.sqlMessage);
        }
        else{
            res.send(result)
        }
    })
}

const deletebank = (req, res) => {
    const data = req.params.pid
    const query = 'DELETE FROM products WHERE pid = ?'
    connection.query(query,data, function(error, result){
        if (error){
            console.log("Error...", error.sqlMessage);
        }
        else{
            res.send(result);
        }
    })
}
const patchbank = (req, res) => {
    const data = [req.body.pqty, req.params.pid]
    const query = "UPDATE products SET pqty = ? WHERE pid = ? "
     connection.query(query, data, function(error, result){
        if (error){
            console.log("Error...", error.sqlMessage);
        }
        else{
            res.send(result);
        }
    })
}

const putbank = (req, res) => {
    
    const data = [req.body.pqty, req.body.price, req.body.pname, req.params.pid];
    let query = "UPDATE products SET pname = ?, price = ? , pqty = ? WHERE pid = ? ";

    connection.query(query, data, function(error, result){
         if (error){
            console.log("Error...", error.sqlMessage);
        }
        else{
            res.send(result);
        }
       
    })
}

module.exports = {getbank, postbank, patchbank, deletebank, putbank}