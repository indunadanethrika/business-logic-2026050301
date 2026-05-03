const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const ClassRoomSchema = new Schema({
    clId : Number,
    clName : String
});

const ClassRoom = mongoose.model('ClassRoom',ClassRoomSchema);

module.exports = ClassRoom;
