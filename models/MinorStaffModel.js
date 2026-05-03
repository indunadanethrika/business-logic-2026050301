const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const MinorStaffSchema = Schema({
    msId : Number,
    msName : String
});

const MinorStaff = mongoose.model('MinorStaff', MinorStaffSchema);
module.exports = MinorStaff;