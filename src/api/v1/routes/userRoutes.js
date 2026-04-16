const express = require('express');
const { upsertProfile, getProfile } = require('../../../controllers/userController');
const auth = require('../../../middleware/authMiddleware');
const upload = require('../../../middleware/upload');
const { upsertProfileValidation } = require('../../../validators/profileValidators');
const validate = require('../../../middleware/validate');

const router = express.Router();

router.use(auth);
router.get('/profile', getProfile);
router.put('/profile', upload.single('bodyImage'), upsertProfileValidation, validate, upsertProfile);

module.exports = router;
