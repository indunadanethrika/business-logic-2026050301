const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const PrincipalSchema = new Schema({
    princeId : Number,
    princeName : String
});

const Principal = mongoose.model('Principal', PrincipalSchema);

module.exports = Principal;