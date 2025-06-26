const service = require('../services/feasibilitycheckService.js');

module.exports.evaluateFeasibility = function evaluateFeasibility(req, res) {
    service.evaluateFeasibility(req, res);
}

