const express = require('express');
const studentController = require('../controllers/studentController');
const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');

const router = express.Router();

router.use(authMiddleware);

router.get('/', studentController.getAllStudents);
router.get('/:id', studentController.getStudentById);
router.post('/', roleMiddleware(['Super Admin', 'Teacher']), studentController.createStudent);
router.put('/:id', roleMiddleware(['Super Admin', 'Teacher']), studentController.updateStudent);
router.delete('/:id', roleMiddleware(['Super Admin']), studentController.deleteStudent);

module.exports = router;
