const SportsTeacher = require('./../models/SportsTeacherModel');

const addSportsTeacher = (req, res, next) => {
    const sportTeacher = new SportsTeacher({
        stId : req.body.stId,
        stName : req.body.stName
    });

    sportTeacher.save()
        .then((data) => {
            res.json(data);
        })
        .catch((error) => {
            res.json(error);
        })
};


const getSportsTeachers = (req, res, next) => {
    SportsTeacher.find()
        .then((data) => {
            res.json(data);
        })
        .catch((error) => {
            res.json(error);
        })
};

exports.getSportsTeachers = getSportsTeachers;
exports.addSportsTeacher = addSportsTeacher;