// npm init -y

// cd ExpressCode/RestAPI
// node --watch ./index.js
// npm i validator cors


const express = require('express');
const port = process.env.PORT || 8000;

const cors = require('cors');

const app = express();

// getting data of json format
app.use(express.json());

// CORS No Access-Control-Allow-Origin
app.use(cors());

// getting data from form on html file
app.use(express.urlencoded({extended:true}));

const userRouter = require('./routers/userRouters');
app.use(userRouter)



app.listen(port,()=>console.log(`connection setup at ${port}`))