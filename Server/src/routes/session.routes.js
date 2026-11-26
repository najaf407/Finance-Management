const express = require('express');
const router =  express.Router();
const auth = require('../middlewares/auth.middleware');
const { LogOut, Refresh } = require('../controllers/session.controller');


router.post('/logout', auth, LogOut);
router.post('/refresh', Refresh);

module.exports = router;