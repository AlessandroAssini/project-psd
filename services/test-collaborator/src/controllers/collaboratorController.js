const service = require('../services/collaboratorService.js');

module.exports.checkFeasibility = function checkFeasibility(req, res) {
    service.checkFeasibility(req, res);
}

