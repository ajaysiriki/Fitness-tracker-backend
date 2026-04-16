const express = require('express');
const { register, login } = require('../../../controllers/authController');
const { registerValidation, loginValidation } = require('../../../validators/authValidators');
const validate = require('../../../middleware/validate');
const { authRateLimiter } = require('../../../middleware/rateLimiter');

const router = express.Router();

router.post('/register', authRateLimiter, registerValidation, validate, register);
router.post('/login', authRateLimiter, loginValidation, validate, login);

module.exports = router;
