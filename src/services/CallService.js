const { exec } = require('child_process');
const dotenv = require('dotenv');

dotenv.config();

class CallService {
    constructor() {
        this.reloadCommand = process.env.AST_RELOAD_COMMAND;
    }

    initiateCall(extension, callback) {
        const command = `sudo -u ${process.env.AST_SERVER_USER} ${process.env.AST_SCRIPT_PATH} ${extension}`;
        exec(command, (error, stdout, stderr) => {
            if (error) {
                return callback({ success: false, message: stderr || error.message });
            }
            callback({ success: true, message: stdout });
        });
    }

    terminateCall(callId, callback) {
        // Logic to terminate a call using the callId
        // This is a placeholder for actual implementation
        callback({ success: true, message: `Call ${callId} terminated.` });
    }

    reloadAsterisk(callback) {
        exec(this.reloadCommand, (error, stdout, stderr) => {
            if (error) {
                return callback({ success: false, message: stderr || error.message });
            }
            callback({ success: true, message: stdout });
        });
    }
}

module.exports = CallService;