const mongoose = require('mongoose');
const schema = mongoose.Schema;

const VicePrincipalSchema = new schema({
    vpId : Number,
    vpName : String
});

const VicePricipal = mongoose.model('VicePricipal', VicePrincipalSchema);

module.exports = VicePricipal;