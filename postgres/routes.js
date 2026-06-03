const express = require('express');
const router = express.Router();
const controller = require('./controller');

router.post('/students', controller.createStudent);
router.get('/students', controller.getAllStudents);
router.get('/students/:id', controller.getStudentById);
router.put('/students/:id', controller.updateStudent);
router.delete('/students/:id', controller.deleteStudent);

module.exports = router;
