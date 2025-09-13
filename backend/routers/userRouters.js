
const express = require('express');

const router = new express.Router();
const {verifyToken} = require('../middlewares/verifyToken')

require('../database/conn');
const User = require('../models/userSchema');

// router.get('/', (req, res) => {
//     res.send('Express Router In RestAPI complete app');
// });



// router.get('/', (req,res) => { res.send('hello from other side'); })

// create new student
// router.post("/users",(req,res)=>{
//     console.log(req.body);
//     const newuser = new User(req.body);
//     newuser.save()
//     .then(()=>{ res.status(201).send(user) })
//     .catch((err)=>{ res.status(400).send(err) })
// })

// register new user document
router.post("/users", verifyToken, async (req, res) => {
    console.log(req.body);

    try {

        const newuser = new User(req.body);
        const createUser = await newuser.save();
        res.status(201).send(createUser);

    }
    catch (err) {
        res.status(400).send(err);
        // res.json(err.errors.message);
    }
})

// read data of registered users
router.get('/users', verifyToken, async (req, res) => {
    try {
        const userDataRead = await User.find();
        res.send(userDataRead);
    } catch (err) { res.send(err) }
})

// get individual user data using email and password
router.post('/login', verifyToken, async (req, res) => {
    console.log('req.params: ', req.body)
    try {

        // const userExist = await User.findOne({Email: req.body.Email, password: req.body.password})
        const Email = req.body.Email;
        const userExist = await User.findOne({Email})
        console.log(userExist)
        if(!userExist){ throw new Error('wrong credentials') }
        else { res.send(userExist) }

    }
    catch (err) { res.send(err) }
})



// get individual user data using id
router.get('/users/:id', verifyToken, async (req, res) => {
    console.log('req.params: ', req.params)
    try {
        const _id = req.params.id;
        const userIndData = await User.findById(_id);
        console.log(userIndData);
        if (!userIndData) { return res.status(500).send() }
        else { res.send(userIndData); }
    }
    catch (err) { res.send(err) }
})

// update user by it's id
// body -> raw -> json
router.patch('/users/:id', verifyToken, async (req, res) => {
    console.log('req.body: ', req.body)
    try {
        const _id = req.params.id;
        if (req.body.password === req.body.cpassword) { 
            const updateUserData = await User.findByIdAndUpdate(_id, req.body, { new: true });
            res.status(201).send(updateUserData);
            console.log(updateUserData)
        }
        else{
            res.status(500).send('password and cpassword must be same')
        }

    }
    catch (err) { res.status(500).send(err) }
})


// update user by it's id
// body -> raw -> json
router.put('/users/:id', verifyToken, async (req, res) => {
    console.log('req.body: ', req.body)
    try {
        const _id = req.params.id;
        if (req.body.password === req.body.cpassword) { 
            const updateUserData = await User.findByIdAndUpdate(_id, req.body, { new: true });
            res.status(201).send(updateUserData);
            console.log(updateUserData)
        }
        else{
            res.status(500).send('password and cpassword must be same')
        }


    }
    catch (err) { res.status(500).send(err) }
})


// handling delete request
router.delete('/users/:id', verifyToken, async (req, res) => {
    try {
        const deleteUserData = await User.findByIdAndDelete(req.params.id);
        if (!req.params.id) { return res.status(400).send(); }
        res.send(deleteUserData);
    }
    catch (err) { res.status(500).send(err) }
})



module.exports = router;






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
//     "First_Name": "mohit",
//      "Last_Name": "mudgal",
//      "Gender": "male",
//      "Email": "mmudgal34@gmail.com",
//      "age": 27,
//      "password": "Triveni_kaul33",
//      "cpassword": "Triveni_kaul33",
//      "dob": "2009-03-17",
//      "state": "Uttar Pradesh",
//      "district": "Paschim Medinipur",
//      "tehsil": "Fatehpur"
//  }