const express = require('express');
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const { z } = require('zod');
const { userModel, todoModel } = require('./db');
const { auth, secret, jwt } = require('./auth');
const app = express();
const port = 3000;
mongoose.connect("mongodb+srv://umairlari:umairlari@cluster0.dydq9ij.mongodb.net/Todo");

app.use(express.json());

app.get('/',(req,res) => {
    res.json({
        message : "the server is running fine"
    });
})

app.post('/signup', async (req, res) => {
    const requiredBody = z.object({
        email : z.string().min(3).max(100).email(),
        name : z.string().min(3).max(100),
        password : z.string().min(3).max(30)
    })
    
    const parsedData = requiredBody.safeParse(req.body);

    if(!parsedData){
        res.status(405).json({
            message : 'write correct email and password formats',
            error : parsedData.error
        });
        return;
    }

    const email = req.body.email;
    const password = req.body.password;
    const name = req.body.name;
    const error = false;
    try{
        const hashedpass = await bcrypt.hash(password,5);
        await userModel.create({
            email: email,
            password: hashedpass,
            salt : salt,
            name: name
        });
    } catch(err){
        error = true;
    }
    if(!error){
        res.json({ 
            message: 'User created'
        });
    } else {
        res.json({
            message : 'the user already exists'
        })
    }
});

app.post('/signin', async (req, res) => {
    const email = req.body.email;
    const password = req.body.password;
    const user = await userModel.findOne({
        email : email
    });

    if(!user){
        res.status(402).json({
            message : "Wrong Email or unregistered user"
        });
        return;
    }

    const flag = await bcrypt.compare(password, response.password);

    if(flag) {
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

app.post('/todo', auth, async (req, res) => {
    const title = req.body.title;
    await todoModel.create({
        userId: req.userId,
        title: title,
        done: false
    });
    res.json({ 
        message: 'Todo created'
    });
});

app.get('/todo',auth, async (req, res) => {
    const todos = await todoModel.find({
        userId: req.userId
    });
    res.json(todos);
});

app.listen(port);