const { exec } = require('child_process');
const dotenv = require('dotenv');

dotenv.config();

const AST_SCRIPT_PATH = process.env.AST_SCRIPT_PATH;
const AST_RELOAD_COMMAND = process.env.AST_RELOAD_COMMAND;
const AST_SERVER_USER = process.env.AST_SERVER_USER;

const executeScript = (extension, password, context, type) => {
    return new Promise((resolve, reject) => {
        const command = `sudo -u ${AST_SERVER_USER} ${AST_SCRIPT_PATH} ${extension} ${password} ${context} ${type}`;
        exec(command, (error, stdout, stderr) => {
            if (error) {
                return reject(`Error executing script: ${stderr || error.message}`);
            }
            resolve(stdout);
        });
    });
};

const reloadAsterisk = () => {
    return new Promise((resolve, reject) => {
        exec(AST_RELOAD_COMMAND, (error, stdout, stderr) => {
            if (error) {
                return reject(`Error reloading Asterisk: ${stderr || error.message}`);
            }
            resolve(stdout);
        });
    });
};

module.exports = {
    executeScript,
    reloadAsterisk
};