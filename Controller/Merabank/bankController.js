const connection = require('../../Model/dbConnect')


const getbank = (req, res) => {
    let query = 'SELECT * FROM mybank';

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
    const query = "INSERT INTO mybank SET ?";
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
    const data = req.params.id
    const query = 'DELETE FROM mybank WHERE id = ?'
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
    const data = [req.body.phoneno, req.params.id]
    const query = "UPDATE mybank SET phoneno = ? WHERE id = ? "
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
    
    const data = [req.body.bankname, req.body.phoneno, req.body.accountno, req.params.id];
    let query = "UPDATE mybank SET bankname = ?, phoneno = ? , accountno = ? WHERE id = ? ";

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





