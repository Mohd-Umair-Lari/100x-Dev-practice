const mongoose = require('mongoose');

const Schema = mongoose.Schema;
const ObjectId = mongoose.ObjectId;

const userSchema = new Schema({
    id: ObjectId,
    name: String,
    email: {type: String, unique: true},
    password: String
});

const TodoSchema  = new Schema({
    id: ObjectId,
    userId: ObjectId,
    title: String,
    done: Boolean
});

const User = mongoose.model('User', userSchema);
const Todo = mongoose.model('Todo', TodoSchema);

module.exports = { 
    userModel: User,
    todoModel: Todo
};
