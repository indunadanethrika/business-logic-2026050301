const vicePrincipal = require('./../models/VicePrincipalModel');

const addVicePrincipla = (req, res, next) => {
    const vp = new vicePrincipal({
        vpId : req.body.vpId,
        vpName : req.body.vpName
    });

    vp.save()
        .then((data) => {
            res.json(data);
        })
        .catch((error) => {
            res.json(error);
        });
};

const getVicePrincipal = (req, res, next) => {
    vicePrincipal.find()
        .then((data) => {
            res.json(data);
        })
        .catch((error) => {
            res.json(error);
        })
}

exports.addVicePrincipla = addVicePrincipla;
exports.getVicePrincipal = getVicePrincipal;