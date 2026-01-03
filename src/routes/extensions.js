const express = require('express');
const router = express.Router();
const extensionService = require('../services/extensionService');

router.post('/', async (req, res, next) => {
  try {
    const result = await extensionService.createExtension(req.body);
    res.status(201).json({ success: true, id: result.id });
  } catch (err) {
    if (err && err.status) return res.status(err.status).json({ success: false, message: err.message });
    next(err);
  }
});

module.exports = router;
