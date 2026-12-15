const express=require("express");
const app=express();
const {adminModel, userModel, courseModel, purchaseModel} = require('./db.js')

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
})

app.listen(3000);