const service = require('../services/finalprotocolService.js');

module.exports.submitFinalProtocol = function submitFinalProtocol(req, res) {
    service.submitFinalProtocol(req, res);
}

