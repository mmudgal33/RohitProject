const express = require('express');

const postController = new express.Router();
const {verifyToken} = require('../middlewares/verifyToken')

require('../database/conn');
const Post = require('../models/postSchema');



// const postController = require("express").Router()
// const Product = require("../models/ProductSchema")
// const {verifyToken, verifyTokenAdmin} = require('../middlewares/verifyToken')

// get all
postController.get('/', verifyToken, async(req, res) => {
    try {
        const posts = await Post.find(req.query)
        return res.status(200).json(posts)
    } catch (error) {
        console.error(error)
    }
})

// get one
postController.get('/find/:id', verifyToken, async(req, res) => {
   try {
    const postId = req.params.id
    const post = await Postt.findById(postId)
    if(!post){
        return res.status(500).json({msg: "No post with such id!"})
    }
    return res.status(200).json(post)
   } catch (error) {
    console.error(error)
   }
})

// create product
postController.post('/', verifyTokenAdmin, async(req, res) => {
    try {
        const newPost = await Post.create({...req.body})
        return res.status(201).json(newPost)
    } catch (error) {
        console.error(error)
    }
})

module.exports = postController