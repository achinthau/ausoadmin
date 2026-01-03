const mysql = require('mysql2/promise');
const config = require('../config');

const pool = mysql.createPool(config.db);

async function insertExtension({ extension, password, context, status, exten_type, updatedby }) {
  const sql = `INSERT INTO au_exten (extension,password,context,status,exten_type,updatedby) VALUES (?,?,?,?,?,?)`;
  const [result] = await pool.execute(sql, [extension, password, context, status, exten_type, updatedby]);
  return result.insertId;
}

async function updateExtension(id, fields) {
  const sets = [];
  const params = [];
  for (const k of Object.keys(fields)) {
    sets.push(`\`${k}\` = ?`);
    params.push(fields[k]);
  }
  params.push(id);
  const sql = `UPDATE au_exten SET ${sets.join(', ')} WHERE id = ?`;
  const [result] = await pool.execute(sql, params);
  return result.affectedRows;
}

module.exports = { insertExtension, updateExtension, pool };
