const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const ObjectId = mongoose.Schema.Types.ObjectId;

const adminSchema = new Schema({
    name : String,
    email : {
        type : String,
        unique : true
    },
    password : String,
    role : String,
});

const userSchema = new Schema({
    name: String,
    email: {type: String, unique: true},
    password: String
});

const courseSchema = new Schema({
    courseId: ObjectId,
    title: String,
    price : Float64Array,
});

const purchaseSchema = new Scheam({
    userId : ObjectId,
    courseId : ObjectId,
    amount : Float64Array
});


const Admin = mongoose.model('Admin', adminSchema);
const User = mongoose.model('User', userSchema);
const Course = mongoose.model('Course', courseSchema);
const Purchase = mongoose.model('Purchase', purchaseSchema);

module.exports = { 
    adminModel: Admin,
    userModel: User,
    courseModel: Course,
    purchaseModel: Purchase
};
