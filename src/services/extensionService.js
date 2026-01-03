const Joi = require('joi');
const db = require('../db');
const shell = require('../shell');

const schema = Joi.object({
  extension: Joi.string().required(),
  password: Joi.string().required(),
  context: Joi.string().default('from-internal'),
  exten_type: Joi.string().valid('peer', 'friend', 'user').default('friend'),
  status: Joi.number().default(1),
  updatedby: Joi.string().allow(null).default(null)
});

async function createExtension(payload) {
  const { error, value } = schema.validate(payload);
  if (error) throw { status: 400, message: error.message };

  const id = await db.insertExtension(value);
  if (!id) throw { status: 500, message: 'DB insert failed' };

  try {
    await shell.runSipUserScript(value.extension, value.password, value.context, value.exten_type);
  } catch (err) {
    throw { status: 500, message: 'Failed to execute sipuser script: ' + err.message };
  }

  await new Promise((r) => setTimeout(r, 3000));

  try {
    await shell.reloadAsterisk();
  } catch (err) {
    throw { status: 500, message: 'Asterisk reload failed: ' + err.message };
  }

  return { id };
}

module.exports = { createExtension };
