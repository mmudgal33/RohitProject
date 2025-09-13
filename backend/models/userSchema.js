// const express = require('express');
const mongoose = require('mongoose');

const validator = require("validator")


const userSchema = new mongoose.Schema({
    
    First_Name:{
        type:String,
        required:[true,'name is required'],
        trim:true,
        minlength: 3,
        maxlength: 20,
        match: /^[a-z]+$/
    },
    Last_Name:{
        type:String,
        required:[true,'name is required'],
        trim:true,
        minlength: 3,
        maxlength: 20,
        match: /^[a-z]+$/
    },
    Gender: {
        type: String, 
        enum:['male', 'female', 'other']
    },
    Email: {
        type: String, 
        required: true, 
        unique: [true,"Email already present"],
        lowercase: true,
        validate(value){ if(!validator.isEmail(value)){ throw new Error("Email is Invalid") }  }
        // validate: {
        //     validator: validatorPackage.isEmail,
        //     message: 'Please provide a valid email',
        //   },
      
    },
    age: {
        type: Number,
        required: true,
        min: 10,
        max: 60,
        validate(value){ if(value<0){ throw new Error("age can't be negative") }  }
    },
    password: {
        type: String,
        required: true,
        minlength: 10,
        maxlength: 20,
        match: /^[A-Za-z0-9]\w{8,}$/
    },
    cpassword: {
        type: String,
        required: true,
        min: 6,
        max: 50,
        validate(value){ if(value!=this.password){ throw new Error("password and cpassword must be same") }  }
    },
    dob:{
        type:Date,
        required:true,
        trim:true,
        // default: Date.now
    },
    state:{
        type:String,
        required:true,
        trim:true
    },
    district:{
        type:String,
        required:true,
        trim:true
    },
    tehsil:{
        type:String,
        required:true,
        trim:true,
        // enum: []
    },
    isAdmin: {
        type: Boolean,
        default: false,
    }

})

// creating new collection
const User = new mongoose.model('User',userSchema);
module.exports = User;