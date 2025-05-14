const service = require('../services/protocolfinalService.js');

module.exports.ackFinalProtocol = function ackFinalProtocol(req, res) {
    service.ackFinalProtocol(req, res);
}

