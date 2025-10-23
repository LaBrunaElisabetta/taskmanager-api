const morgan = require('morgan');
const logRequest = morgan('combined');
module.exports = { logRequest };
