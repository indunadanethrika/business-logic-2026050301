const User = require('./model');
const Institute = require('./InstModel');
const Student = require('./models/StudModel');
const Teacher = require('./models/TeacherModel');
const Principal = require('./models/PrincipalModel');

const getPrinciple = (req, res, next) => {
    Principal.find()
        .then(response => {
            res.json({response})
        })
        .catch(error => {
            res.json({message : error})
        });
};

const getTeachers = (req, res, next) => {
    Teacher.find()
        .then(response => {
            res.json({response})
        })
        .catch(error => {
            res.json({message : error})
        });
};

const getStudents = (req, res, next) => {
    Student.find()
        .then(response => {
            res.json({response})
        })
        .catch(error => {
            res.json({message : error})
        });
};

const getInstitute = (req, res, next) => {
    Institute.find()
        .then(response => {
            res.json({response})
        })
        .catch(error => {
            res.json({message : error})
        });
};

const getUsers = (req, res, next) => {
    //cb(users);
    User.find()
        .then(response => {
            res.json({response})
        })
        .catch(error => {
            res.json({message : error})
        });
};

const addPrincipal = (req, res, next) => {
    const principal = new Principal({
        princeId : req.body.princeId,
        princeName : req.body.princeName
    });

    principal.save()
        .then(response => {
            res.json({response})
        })
        .catch(error => {
            res.json({message : error})
        });
};

const addTeacher = (req, res, next) => {
    const teacher = new Teacher({
        teachId : req.body.teachId,
        teachName : req.body.teachName
    });

    teacher.save()
        .then(response => {
            res.json({response})
        })
        .catch(error => {
            res.json({message : error})
        });
};

const addStudent = (req, res, next) => {
    const student = new Student({
        studId : req.body.studId,
        studName : req.body.studName
    });

    student.save()
        .then(response => {
            res.json({response})
        })
        .catch(error => {
            res.json({message : error})
        });
};

const addUser = (req, res, next) => {
    const user = new User({
        id: req.body.id,
        name : req.body.name
    });

    user.save()
        .then(response => {
            res.json({response})
        })
        .catch(error => {
            res.json({message : error})
        });
};

const addInstitute = (req, res, next) => {
    const institute = new Institute({
        id: req.body.id,
        name: req.body.name
    });

    institute.save()
        .then(response => {
            res.json(response)
        })
        .catch(error => {
            res.json({message : error})
        });
}

const updateUser = (req, res, next) => {
    const id = req.body.id;
    const name = req.body.name;

    //const {id,name} = req.body;

    User.updateOne({id : id}, { $set : {name : name}})
        .then(response => {
            res.json({response})
        })
        .catch(error => {
            res.json({message : error})
        });
};

const deleteUser = (req, res, next) => {
    const id = req.body.id;

    User.deleteOne({id : id})
        .then(response => {
            res.json({response})
        })
        .catch(error => {
            res.json({message : error})
        });
};

//const getUserById = (id, cb) => {
//    const user = users.find(user => user.id == id);
//    cb(user);
//};

exports.getPrinciple = getPrinciple;
exports.getTeachers = getTeachers;
exports.addStudent = addStudent;
exports.getStudents = getStudents;

exports.addTeacher = addTeacher;
exports.addPrincipal = addPrincipal;
exports.getUsers = getUsers;
exports.getInstitute = getInstitute;
exports.addUser = addUser;
exports.addInstitute = addInstitute;
exports.updateUser = updateUser;
exports.deleteUser = deleteUser;