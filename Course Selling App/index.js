const mongoose = require('mongoose');
const express=require("express");
const app=express();
const {adminModel, userModel, courseModel, purchaseModel} = require('./db')
const { auth, secret, jwt } = require('./auth');
const { adminHandler } = require("./routes/admin")

app.use(express.json());

adminHandler(app, auth);

app.get("/",(req, res) => {
    return json({
        message : "Server started"
    });
});

app.post("/signup",async (req,res) => {
    const email=req.body.email;
    const password=req.body.password;
    const name=req.body.name;
    let ans = "User created Successfully";
    try{
        await userModel.create({
            name : name,
            email : email,
            password : password,
        });
    }
    catch(e){
        ans = "Some Error Occured during Signup"
    }
    res.json({
        message : ans
    });
});

app.post("/signin", async(req, res) => {
    const email = req.body.email;
    const password = req.body.password;
    const user = await userModel.findOne({
        email: email,
        password: password
    });
    if(user) {
        const token = jwt.sign({ 
            id: user._id.toString()
        }, secret);
        res.json({ 
            token: token
        });
    } else {
        res.status(401).json({
            message: 'Invalid email or password'
        });
    }
});

app.get("/courses", auth, (req,res) => {

});

app.get("/user/courses", auth, (req,res) => {
    
});

app.post("/courses/purchase", auth, (req,res) => {
    // expect user to pay the money skipping the razorpay webhook as of now.
});

app.listen(3000);