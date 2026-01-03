const express = require('express');
const router = express.Router();
const InsertExtenData = require('../services/InsertExtenData');
const shellExecutor = require('../utils/shellExecutor');
const dotenv = require('dotenv');

dotenv.config();

class ExtensionsController {
    async createExtension(req, res) {
        const { extension, password, context, status, exten_type, updatedby } = req.body;
        const type = exten_type.toLowerCase();

        try {
            const insertExtenData = new InsertExtenData();
            const insertResult = await insertExtenData.insertExten(extension, password, context, status, type, updatedby);

            if (insertResult > 0) {
                const scriptPath = process.env.AST_SCRIPT_PATH;
                const reloadCommand = process.env.AST_RELOAD_COMMAND;

                await shellExecutor.executeScript(scriptPath, [extension, password, context, type]);
                await shellExecutor.executeCommand(reloadCommand);

                return res.json({ output_true: "IsSucess:true - User created" });
            } else {
                return res.json({ output_true: "IsSucess:false - Contact administrator" });
            }
        } catch (error) {
            console.error(error);
            return res.status(500).json({ output_true: "IsSucess:false - Internal server error" });
        }
    }

    // Additional methods for updating and deleting extensions can be added here
}

module.exports = new ExtensionsController();