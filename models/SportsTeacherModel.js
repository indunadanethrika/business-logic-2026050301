const mongoose = require('mongoose');
const schema = mongoose.Schema;

const SportsTeacherModel = new schema({
    stId : Number,
    stName : String
});

const SportsTeacher = mongoose.model('SportsTeacher', SportsTeacherModel);
module.exports = SportsTeacher;