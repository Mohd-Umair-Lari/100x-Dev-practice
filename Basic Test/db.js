const mongoose = require('mongoose');

const Schema = mongoose.Schema;
const ObjectId = mongoose.Schema.Types.ObjectId;

const userSchema = new Schema({
    name: String,
    email: {type: String, unique: true},
    password: String
});

const TodoSchema  = new Schema({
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
