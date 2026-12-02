const express = require('express');
const { userModel, todoModel } = require('./db');
const { auth, secret } = require('./auth');
const app = express();
const port = 3000;
mongoose.connect("mongodb+srv://umairlari:umairlari@cluster0.dydq9ij.mongodb.net/Todo");

app.use(express.json());
app.use(auth);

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
            id: user._id 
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

app.post('/todo', async (req, res) => {
    const title = req.body.title;
    const token = req.headers.authorization;
    const decoded = jwt.verify(token, secret);
    await todoModel.create({
        userId: decoded.id,
        title: title,
        done: false
    });
    res.json({ 
        message: 'Todo created'
    });
});

app.get('/todo',async (req, res) => {
    const token = req.headers.authorization;
    const decoded = jwt.verify(token, secret);
    const todos = await todoModel.find({
        userId: decoded.id
    });
    res.json({ 
        todos: todos
    });
});

app.listen(port);