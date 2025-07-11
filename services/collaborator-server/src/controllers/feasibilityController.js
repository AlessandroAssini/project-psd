const service = require('../services/feasibilityService.js');

module.exports.checkFeasibility = function checkFeasibility(req, res) {
    service.checkFeasibility(req, res);
}

