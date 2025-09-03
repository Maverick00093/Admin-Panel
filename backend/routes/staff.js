const express = require('express');
const staffController = require('../controllers/staffController');
const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');

const router = express.Router();

router.use(authMiddleware);

router.get('/', staffController.getAllStaff);
router.get('/:id', staffController.getStaffById);
router.post('/', roleMiddleware(['Super Admin', 'Teacher']), staffController.createStaff);
router.put('/:id', roleMiddleware(['Super Admin', 'Teacher']), staffController.updateStaff);
router.delete('/:id', roleMiddleware(['Super Admin']), staffController.deleteStaff);

module.exports = router;
