const { exec } = require('child_process');
const dotenv = require('dotenv');
const InsertExtenData = require('../services/InsertExtenData');
const CallService = require('../services/CallService');

dotenv.config();

class CallsController {
    async initiateCall(req, res) {
        const { extension, context, type, updatedby } = req.body;

        try {
            const insertExtenData = new InsertExtenData();
            const result = await insertExtenData.insertExten(extension, context, type, updatedby);

            if (result > 0) {
                const scriptPath = process.env.AST_SCRIPT_PATH;
                const reloadCommand = process.env.AST_RELOAD_COMMAND;

                exec(`sudo -u ${process.env.AST_SERVER_USER} ${scriptPath} ${extension} ${context} ${type}`, (error, stdout, stderr) => {
                    if (error) {
                        console.error(`Error executing script: ${error.message}`);
                        return res.status(500).json({ success: false, message: 'Failed to execute script' });
                    }

                    exec(reloadCommand, (reloadError, reloadStdout, reloadStderr) => {
                        if (reloadError) {
                            console.error(`Error reloading Asterisk: ${reloadError.message}`);
                            return res.status(500).json({ success: false, message: 'Failed to reload Asterisk' });
                        }

                        res.json({ success: true, message: 'Call initiated successfully' });
                    });
                });
            } else {
                res.status(400).json({ success: false, message: 'Failed to insert extension data' });
            }
        } catch (error) {
            console.error(`Error in initiateCall: ${error.message}`);
            res.status(500).json({ success: false, message: 'Internal server error' });
        }
    }
}

module.exports = new CallsController();