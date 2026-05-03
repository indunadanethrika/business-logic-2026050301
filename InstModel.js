const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const InstituteSchema = new Schema({
    id : Number,
    name : String
});

const Institute = mongoose.model('Institute', InstituteSchema);

module.exports = Institute;