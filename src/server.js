const express = require('express');
const bodyParser = require('express').json;
const config = require('./config');
const extensionsRouter = require('./routes/extensions');
const winston = require('winston');

const logger = winston.createLogger({
  level: 'info',
  transports: [new winston.transports.Console({ format: winston.format.simple() })]
});

const app = express();
app.use(bodyParser());

app.use('/api/extensions', extensionsRouter);

app.use((err, req, res, next) => {
  logger.error(err.stack || err.message || err);
  res.status(500).json({ success: false, message: 'Internal Server Error' });
});

app.listen(config.port, () => {
  logger.info(`Server running on port ${config.port}`);
});
