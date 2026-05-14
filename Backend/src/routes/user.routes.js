const express = require('express');
const router = express.Router();
const { updateGeminiApiKey } = require('../controllers/user.controller');
const authMiddleware = require('../middlewares/auth.middleware');

router.put('/api-key', authMiddleware.authUser, updateGeminiApiKey);

module.exports = router;
