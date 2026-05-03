const ClassRoom = require('../models/ClassRoomModel');

const addClassRooms = ((req, res, next) => {
    const classRoom = new ClassRoom({
        clId : req.body.clId,
        clName : req.body.clName
    });

    classRoom.save()
        .then((response) => {
            res.json(response);
        })
        .catch((error) => {
            res.json(error);
        })
});

const getClassRooms = ((req, res, next) => {
    ClassRoom.find()
        .then(response => {
            res.json(response);
        })
        .catch(error => {
            res.json({message : error});
        })
});

exports.addClassRooms = addClassRooms;
exports.getClassRooms = getClassRooms;