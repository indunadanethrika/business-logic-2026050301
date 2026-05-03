const MinorStaff = require('../models/MinorStaffModel');

const getMinorStaff = ((req, res, next) => {
    
    MinorStaff.find()
        .then((response) => {
            res.json(response);
        })
        .catch((error) => {
            res.json({ Message : error});
        })
});

const addMinorStaff = ((req, res, next) => {
    const minorStaff = new MinorStaff({
        msId : req.body.msId,
        msName : req.body.msName
    });

    minorStaff.save()
        .then((resData) => {
            res.json(resData);
        })
        .catch((error) => {
            res.json({Message : error});
        })
});

exports.getMinorStaff = getMinorStaff;
exports.addMinorStaff = addMinorStaff;