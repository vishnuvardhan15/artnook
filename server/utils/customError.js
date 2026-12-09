exports.customError = (statusCode , message)=>{
    const error = new Error();
    error.status = statusCode;
    error.statusCode = Number(statusCode);
    error.message = message;
    throw error;
}