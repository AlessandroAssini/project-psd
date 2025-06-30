const service = require('../services/technicalsetupService.js');

module.exports.checkTechnicalSetup = function checkTechnicalSetup(req, res) {
    service.checkTechnicalSetup(req, res);
}

