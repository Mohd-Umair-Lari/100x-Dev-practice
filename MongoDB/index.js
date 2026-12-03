const express = require('express');
const mongoose = require('mongoose');
const { userModel, todoModel } = require('./db');
const { auth, secret, jwt } = require('./auth');
const app = express();
const port = 3000;
mongoose.connect("mongodb+srv://umairlari:umairlari@cluster0.dydq9ij.mongodb.net/Todo");

app.use(express.json());

app.post('/signup', async (req, res) => {
    const email = req.body.email;
    const password = req.body.password;
    const name = req.body.name;
    await userModel.create({
        email: email,
        password: password,
        name: name
    });
    res.json({ 
        message: 'User created'
    });
});

app.post('/signin', async (req, res) => {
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