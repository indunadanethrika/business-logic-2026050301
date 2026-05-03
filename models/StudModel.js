const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const StudSchema = new Schema({
    studId : Number,
    studName : String
});

const Student = mongoose.model('Student', StudSchema);
module.exports = Student;