const express = require('express');
const app = express();
const cors = require('cors');

const controller = require('./controller');
const ClassRoomController = require('./Controllers/ClassRoomController');

app.use(cors());

app.use(
    express.urlencoded({extended : true})
);

app.use(express.json());


//app.get('/classRooms', ClassRoomController.getClassRooms);

//app.get('/principal', controller.getPrinciple);     

app.post('/addClassRooms', (req, res) => {
    ClassRoomController.addClassRooms((req, res, next) => {
        res.send();
    });
});

app.post('/addTeacher', (req, res) => {
    controller.addTeacher((req, res, next) => {
        res.send();
    });
});

app.post('/addPrincipal', (req, res) => {
    controller.addPrincipal((req, res, next) => {
        res.send();
    });
});

app.get('/teachers', (req, res) => {
    controller.getTeachers((req, res, next) => {
        res.send();
    });
});

app.get('/students', (req,res) => {
    controller.getStudents((req, res, next) => {
        res.send();
    });
});

app.get('/users',(req,res) => {
    controller.getUsers((req, res, next) => {
        res.send();
    });
});

app.get('/institute', (req,res) => {
    controller.getInstitute((req,res,next) => {
        res.send();
    });
});

app.post('/createuser', (req, res) => {
    controller.addUser(req.body, (callack) => {
        res.send();
    }); 
});

app.post('/addInstitute', (req,res) => {
    controller.addInstitute(req.body, (callack) => {
        res.send();
    });
});

app.post('/addStudent', (req, res) => {
    controller.addStudent(req.body, (callack) => {
        res.send();
    });
});

app.post('/updateuser', (req, res) => {
    controller.updateUser(req.body, (callack) => {
        res.send(callack);
    });
});

app.post('/deleteuser', (req, res) => {
    controller.deleteUser(req.body, (callack) => {
        res.send(callack);
    });
});

module.exports = app;