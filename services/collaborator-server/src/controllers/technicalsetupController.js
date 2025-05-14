const service = require('../services/technicalsetupService.js');

module.exports.confirmTechnicalSetup = function confirmTechnicalSetup(req, res) {
    service.confirmTechnicalSetup(req, res);
}

