const express = require ('express');
const productsroute = express.Router();
const {getbank, postbank ,patchbank, deletebank, putbank} = require('../../Controller/productsController/productsController')
 const validateSchema = require('../../Controller/productsController/productsvalidation')



productsroute.get('/viewproducts', getbank);
productsroute.post('/addproducts',validateSchema, postbank );
productsroute.patch('/updateproducts/:pid',patchbank);
productsroute.delete('/deleteproducts/:pid', deletebank);
productsroute.put('/updatedata/:pid', putbank);

module.exports = productsroute;