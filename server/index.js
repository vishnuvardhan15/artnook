const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const app = express();
require('./dbConfig')
require("dotenv").config();
const authRoute = require('./Routes/authRoute')
const registerRoute = require('./Routes/registerRoute')
const postRoute = require('./Routes/postRoute')
const path = require('path')

const PORT = process.env.PORT || 8000;

app.use(cors());
app.use(express.json());
app.use(cookieParser());
// public, non-secret settings the browser needs (so nothing is baked into the build)
app.get('/api/config',(req,res)=>{
    res.json({
        cloudinaryCloudName: process.env.CLOUDINARY_CLOUD_NAME || '',
        cloudinaryUploadPreset: process.env.CLOUDINARY_UPLOAD_PRESET || ''
    })
})
app.use('/api/auth',authRoute);
app.use('/api/register',registerRoute);
app.use('/api/post',postRoute)

//error middleware
app.use((err, req, res, next)=>{
    const statusCode = err.statusCode || 500;
    const message = err.message || "Internal Server Error";
    res.status(statusCode).json({
        success: false,
        statusCode,
        message
    })
})

const clientBuildPath = path.join(__dirname, '../client/build');

app.use(express.static(clientBuildPath));

app.get('*', (req, res) => {
    res.sendFile(path.join(clientBuildPath, 'index.html'));
});

app.listen(PORT,()=>{
    console.log("server running at port: "+PORT);
})

module.exports = app;
