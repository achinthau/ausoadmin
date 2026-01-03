const { exec } = require('child_process');
const { promisify } = require('util');
const dotenv = require('dotenv');

dotenv.config();

const execPromise = promisify(exec);

const shellExecutor = {
    executeCommand: async (command) => {
        try {
            const { stdout, stderr } = await execPromise(command);
            if (stderr) {
                throw new Error(stderr);
            }
            return stdout.trim();
        } catch (error) {
            throw new Error(`Command execution failed: ${error.message}`);
        }
    },

    executeScript: async (scriptPath, args = []) => {
        const command = `${scriptPath} ${args.join(' ')}`;
        return await this.executeCommand(command);
    }
};

module.exports = shellExecutor;