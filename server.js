//  Creating server using express

//import express from "express";

const express = require("express");
require('dotenv').config();
require("./Database/conn");  //Command use to Connect to database server

// Offers models
const offerModel = require("./Model/offer_model");

// Product models
const productModel = require("./Model/product_model");

// console.log("Welcome to express");

const app = express();
const PORT = 2003 || process.env.PORT;

//starting route to check health of server
app.get("/", (req, res) =>{
    res.send("Hey server is running fine ");
});

app.get("/product", async (req, res) => {
 const response = await productModel.find();
 console.log('response', response);
 res.end();
});

app.get("/offer", (req,res)=> {
    res.json([
        {id:1, name: "Clothes", offers:"50%", expiry:"2 Hour", description:"H&M clothes"},
        {id:1, name: "Shoes", offers:"40%", expiry:"5 Hour", description:"Puma , Nike Shoes"},
        {id:1, name: "Mobile", offers:"10%", expiry:"1 day", description:"Samsung Mobile"},
        {id:1, name:"Laptop" , offers:"25%", expiry:"2 Hour", description:"Asus Laptop"},
        {id:1, name:"Sports" , offers:"70%", expiry:"8 Hour", description:"SG bat"},
        {id:1, name: "Accesories", offers:"50%", expiry:"1 Hour", description:"Fossil watches"},
    ]);
});

app.listen(PORT, (err) => {
    if(err){
        console.log("Server started to fail", err);
        return
    }
    console.log(`Server is running on port ${PORT}`);
});