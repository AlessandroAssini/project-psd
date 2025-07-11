const service = require('../services/technicalsetupService.js');

module.exports.submitTechnicalSetup = function submitTechnicalSetup(req, res) {
    service.submitTechnicalSetup(req, res);
}

module.exports.checkTechnicalSetupStatus = function checkTechnicalSetupStatus(req, res) {
    service.checkTechnicalSetupStatus(req, res);
}

