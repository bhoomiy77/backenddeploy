const express = require ('express');
const bankroutes = express.Router();
const {getbank, postbank ,patchbank, deletebank, putbank} = require('../../Controller/Merabank/bankController')
  const validateSchema = require('../../Controller/Merabank/bankvalidation')

bankroutes.get('/viewbank', getbank);
bankroutes.post('/addbank',validateSchema, postbank );
bankroutes.patch('/updatebank/:id',patchbank);
bankroutes.delete('/deletebank/:id', deletebank);
bankroutes.put('/updatedata/:id', putbank);

module.exports = bankroutes;