const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const TeachSchema = new Schema({
    teachId : Number,
    teachName : String
});

const Teacher = mongoose.model('Teacher', TeachSchema);

module.exports = Teacher;