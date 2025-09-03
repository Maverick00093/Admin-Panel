const express = require('express');
const settingController = require('../controllers/settingController');
const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');

const router = express.Router();

router.use(authMiddleware);

router.get('/', settingController.getSettings);
router.put('/', roleMiddleware(['Super Admin']), settingController.updateSettings);

module.exports = router;
