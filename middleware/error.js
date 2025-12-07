const errorResponse = require("../utils/errorResponse");

const errorHandler = (err , req , res, next)=>{
    let error={...err};
    error.message=err.message;

    // log to console for dev
    console.log(err);

    // mongoose duplicate key
    if (err.code ===11000){
        const message='duplicate field value entered';
        error = new errorResponse(message,400);
    }

    // mongoose validation error
    if(err.name=='ValidationError'){
        const message=Object.values(err.errors).map(val=>val.message);
        error = new errorResponse(message, 400);
    }

    // mongoose bad objectID
    if(err.name === 'CastError'){
        const message =`object not found with id ${err.value}`;
        error =new errorResponse(message,404);
    }

    res.status(error.statusCode || 500).json({
        success:false,
        message:error.message || 'server error'
    });
}

module.exports=errorHandler;