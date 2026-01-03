const express = require('express');
const router = express.Router();

const extensionsRoutes = require('./extensions');
const queuesRoutes = require('./queues');
const callsRoutes = require('./calls');

router.use('/extensions', extensionsRoutes);
router.use('/queues', queuesRoutes);
router.use('/calls', callsRoutes);

module.exports = router;