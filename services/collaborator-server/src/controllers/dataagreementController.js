const service = require('../services/dataagreementService.js');

module.exports.processDSA = function processDSA(req, res) {
    service.processDSA(req, res);
}

