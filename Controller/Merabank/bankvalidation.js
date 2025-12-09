const joi = require("joi");

const bankSchema = joi.object({
    id: joi.string().required(),
    bankname: joi.string().required(),
    accountno: joi.string().required(),
    phoneno: joi.string().required()

})
const validateSchema = (req, res, next) =>{
    const{error} = bankSchema.validate(req.body);
    if(error){
        return res.send('Invalid req');
    }
    //else{
   //     return res.send("Added Successfully...");
   // }
   next()
}
module.exports = validateSchema;