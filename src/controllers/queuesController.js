const express = require('express');
const router = express.Router();
const QueueService = require('../services/QueueService');

class QueuesController {
    async createQueue(req, res) {
        try {
            const { queueName, members } = req.body;
            const result = await QueueService.createQueue(queueName, members);
            res.status(201).json({ success: true, data: result });
        } catch (error) {
            res.status(500).json({ success: false, message: error.message });
        }
    }

    async updateQueue(req, res) {
        try {
            const { queueId } = req.params;
            const { members } = req.body;
            const result = await QueueService.updateQueue(queueId, members);
            res.status(200).json({ success: true, data: result });
        } catch (error) {
            res.status(500).json({ success: false, message: error.message });
        }
    }

    async deleteQueue(req, res) {
        try {
            const { queueId } = req.params;
            await QueueService.deleteQueue(queueId);
            res.status(204).send();
        } catch (error) {
            res.status(500).json({ success: false, message: error.message });
        }
    }

    async getQueue(req, res) {
        try {
            const { queueId } = req.params;
            const result = await QueueService.getQueue(queueId);
            res.status(200).json({ success: true, data: result });
        } catch (error) {
            res.status(500).json({ success: false, message: error.message });
        }
    }

    async listQueues(req, res) {
        try {
            const result = await QueueService.listQueues();
            res.status(200).json({ success: true, data: result });
        } catch (error) {
            res.status(500).json({ success: false, message: error.message });
        }
    }
}

module.exports = new QueuesController();