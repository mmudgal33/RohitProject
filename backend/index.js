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
const postRouter = require('./routers/postRouters');
const uploadRouter = require('./routers/uploadRouters');

app.use('/post', postRouter)
app.use('/upload', uploadRouter)

app.use(userRouter)



app.listen(port,()=>console.log(`connection setup at ${port}`))










// body -> raw -> json

// UNDERSTAND PLAYLISTS IN DB BUT PLAYLIST HERE

// ctrl c
// cmd -> mongosh

// mongosh
// show dbs -> oram db created
// use oram
// show collections -> userdatas created
// db.users.find()
// .exit

// ttchannel>
// db.users.drop()
// db.oram.users.dropIndex("age_1")
// db.users.getIndexes()
// db.dropDatabase()

// db.users.updateOne({_id:"68b32b1992dd4db42dd0e44f"},{$set:{"isAdmin":true}})

// db.Owners.update({ _id: req.params.id },{"$set":{"active":false}})
//   .then(dbModel => res.json(dbModel))
//   .catch(err => res.status(422).json(err));
 
// db.users.updateOne({ _id: ObjectId("68b32b1992dd4db42dd0e44f")},{$set:{ isAdmin: true}})

// db.users.updateOne({username: 'mmudgal33'},{$set:{ isAdmin: true}})


// {
//     _id: ObjectId("68b32b1992dd4db42dd0e44f"),
//     username: 'mmudgal33',
//     email: 'mmudgal33@gmail.com',
//     password: '$2b$10$fzsGt3lX/l1ii63B43X72OjPSnfxz8yyMAAmvIgSNxCYf6QLl6s52',   // Trivenikaul@33
//     isAdmin: true,
//     __v: 0
//   },