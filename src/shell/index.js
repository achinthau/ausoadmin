const { spawn } = require('child_process');
const path = require('path');
const { scriptsPath, asteriskCmd } = require('../config');

function runCommand(command, args, options = {}) {
  return new Promise((resolve, reject) => {
    const p = spawn(command, args, options);
    let stdout = '';
    let stderr = '';
    if (p.stdout) p.stdout.on('data', (d) => (stdout += d.toString()));
    if (p.stderr) p.stderr.on('data', (d) => (stderr += d.toString()));
    p.on('close', (code) => {
      if (code === 0) resolve({ stdout, stderr, code });
      else reject(new Error(`Exit ${code}: ${stderr || stdout}`));
    });
    p.on('error', (err) => reject(err));
  });
}

async function runSipUserScript(extension, password, context, exten_type) {
  const script = path.join(scriptsPath, 'sipuser.sh');
  return runCommand('sudo', ['-u', 'www-data', script, extension, password, context, exten_type]);
}

async function runUpdateSipUserScript(extension, password, context, exten_type) {
  const script = path.join(scriptsPath, 'updateSipuser.sh');
  return runCommand('sudo', ['-u', 'www-data', script, extension, password, context, exten_type]);
}

async function reloadAsterisk() {
  return runCommand('sudo', [asteriskCmd, '-rx', 'sip reload']);
}

module.exports = { runSipUserScript, runUpdateSipUserScript, reloadAsterisk };
