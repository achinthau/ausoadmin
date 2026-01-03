const express = require('express');
const router = express.Router();
const CallsController = require('../controllers/callsController');

const callsController = new CallsController();

router.post('/initiate', callsController.initiateCall.bind(callsController));
router.post('/terminate', callsController.terminateCall.bind(callsController));
router.get('/status/:callId', callsController.getCallStatus.bind(callsController));

module.exports = router;