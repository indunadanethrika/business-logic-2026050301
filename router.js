const express = require('express');
const router = express.Router();
const controller = require('./controller');
const classRoomController = require('./Controllers/ClassRoomController');
const minorStaffController = require('./Controllers/MinorStaffController');
const sportsTeacherController = require('./Controllers/SportsTeacherController');
const vicePrincipalController = require('./Controllers/VicePrincipalController');
const { route } = require('./app');

router.get('/vicePrincipal', vicePrincipalController.getVicePrincipal);
router.get('/sportsTeachers', sportsTeacherController.getSportsTeachers);
router.get('/minorStaff', minorStaffController.getMinorStaff);
router.get('/classRooms', classRoomController.getClassRooms);
router.get('/principal', controller.getPrinciple);
router.get('/teachers', controller.getTeachers);
router.get('/students', controller.getStudents);
router.get('/users', controller.getUsers);
router.get('/institute', controller.getInstitute);

router.post('/addVicePresident', vicePrincipalController.addVicePrincipla);
router.post('/addSportTeacher', sportsTeacherController.addSportsTeacher);
router.post('/addMinorStaff', minorStaffController.addMinorStaff);
router.post('/addClassRooms', classRoomController.addClassRooms);
router.post('/createuser', controller.addUser);
router.post('/addTeacher', controller.addTeacher);
router.post('/addPrincipal', controller.addPrincipal);
router.post('/addInstitute', controller.addInstitute);
router.post('/addStudent', controller.addStudent);

router.post('/updateuser', controller.updateUser);
router.post('/deleteuser', controller.deleteUser);

module.exports = router;