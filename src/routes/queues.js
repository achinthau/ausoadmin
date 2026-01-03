const express = require('express');
const router = express.Router();
const QueuesController = require('../controllers/queuesController');

const queuesController = new QueuesController();

router.post('/create', queuesController.createQueue.bind(queuesController));
router.get('/', queuesController.getAllQueues.bind(queuesController));
router.delete('/:id', queuesController.deleteQueue.bind(queuesController));

module.exports = router;