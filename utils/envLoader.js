const dotenv = require('dotenv');
const path = require('path');

function loadEnv(envName = 'qa') {
  const envPath = path.resolve(__dirname, `../.env.${envName}`);
  const result = dotenv.config({ path: envPath });

  if (result.error) {
    throw new Error(`❌ Failed to load .env.${envName} file`);
  }

  return process.env;
}

module.exports = { loadEnv };
