const { exec } = require('child_process');
const dotenv = require('dotenv');

dotenv.config();

class QueueService {
    constructor() {
        this.scriptPath = process.env.AST_SCRIPT_PATH;
        this.reloadCommand = process.env.AST_RELOAD_COMMAND;
    }

    addMemberToQueue(queueName, member) {
        return new Promise((resolve, reject) => {
            const command = `${this.scriptPath} add ${queueName} ${member}`;
            exec(command, (error, stdout, stderr) => {
                if (error) {
                    return reject(`Error adding member to queue: ${stderr}`);
                }
                resolve(stdout);
            });
        });
    }

    removeMemberFromQueue(queueName, member) {
        return new Promise((resolve, reject) => {
            const command = `${this.scriptPath} remove ${queueName} ${member}`;
            exec(command, (error, stdout, stderr) => {
                if (error) {
                    return reject(`Error removing member from queue: ${stderr}`);
                }
                resolve(stdout);
            });
        });
    }

    reloadQueues() {
        return new Promise((resolve, reject) => {
            exec(this.reloadCommand, (error, stdout, stderr) => {
                if (error) {
                    return reject(`Error reloading queues: ${stderr}`);
                }
                resolve(stdout);
            });
        });
    }
}

module.exports = QueueService;