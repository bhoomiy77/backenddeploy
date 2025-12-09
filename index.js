const express = require ('express');
const app = express();
const port = 5500;
app.use(express.json());
const dotenv = require('dotenv');
dotenv.config();

const bankroutes = require('./Routes/bank/bankRoutes');
//const productsroute = require ('./Routes/products/productsroute');
//pp.use(express.json());
const bank = require('./Routes/bank/bankRoutes');
//const products = require('./Routes/products/productsroute');
app.use('/', bankroutes)
//app.use('/', productsroute)


app.listen(port, () =>{
    console.log(`server is running on port ${port}`)
})