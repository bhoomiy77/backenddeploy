const joi = require("joi");

const productsSchema = joi.object({
    pid: joi.string().required(),
    pname: joi.string().required(),
    price: joi.number().required(),
    pqty: joi.string().required()

})
const validateSchema = (req, res, next) =>{
    const{error} = productsSchema.validate(req.body);
    if(error){
        return res.send('Invalid req');
    }
    //else{
   //     return res.send("Added Successfully...");
   // }
   next()
}
module.exports = validateSchema;